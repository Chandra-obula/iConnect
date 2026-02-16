# iConnect (IC) API Specification
**Version 1.0 — Phase 1 MVP**

- **Base URL:** `https://api.iconnect.intranet/v1`
- **Protocol:** HTTPS only (TLS 1.2+)
- **Auth Scheme:** Bearer JWT — Cognito RS256
- **Content-Type:** application/json
- **Status:** Production-Ready
- **Date:** February 2026

---

## Table of Contents

1. [Overview](#1-overview)
2. [Authentication & Authorization](#2-authentication--authorization)
3. [Global Response Format](#3-global-response-format)
4. [Error Response Standard](#4-error-response-standard)
5. [Pagination & Filtering Model](#5-pagination--filtering-model)
6. [Module APIs](#6-module-apis)
   - [6.1 Attendance](#61-attendance)
   - [6.2 Announcements](#62-announcements)
   - [6.3 Knowledge Base](#63-knowledge-base)
   - [6.4 Blogs](#64-blogs)
   - [6.5 Surveys](#65-surveys)
   - [6.6 Polls](#66-polls)
   - [6.7 Notifications](#67-notifications)
   - [6.8 External News Feed](#68-external-news-feed)
   - [6.9 Admin Center](#69-admin-center)
7. [Events Emitted](#7-events-emitted)
8. [Security Enforcement Rules](#8-security-enforcement-rules)
9. [Audit Logging Rules](#9-audit-logging-rules)
10. [Versioning Strategy](#10-versioning-strategy)
11. [Appendices](#appendices)

---

## 1. Overview

iConnect is the enterprise intranet and employee engagement platform within the iNexus product suite. This document specifies every REST API endpoint, request and response schema, security model, and integration contract for iConnect Phase 1 MVP.

### 1.1 Design Principles

- **RESTful resource modeling** — URLs identify resources; HTTP verbs express intent.
- **Consistent envelope** — every response uses the same top-level JSON shape.
- **Tenant isolation** — `tenant_id` is derived from the validated JWT, never supplied by the caller.
- **Fail-closed security** — any missing, invalid, or indeterminate authorization returns 403.
- **Server-side timestamps** — `created_at`, `updated_at`, and event timestamps are always server-set.
- **Idempotent PUT and PATCH** — retrying with the same payload produces the same state.

### 1.2 Base URL

- **Production:** `https://api.iconnect.intranet/v1`
- **Staging:** `https://api-staging.iconnect.intranet/v1`
- **Local Dev:** `http://localhost:8000/v1`

### 1.3 Technology Stack

| Component | Technology |
|-----------|------------|
| API Framework | FastAPI (Python 3.11+) |
| Database | PostgreSQL 15 — ic schema |
| Auth Provider | Amazon Cognito (shared with iPersonnel) |
| Token Algorithm | RS256 — validated via Cognito JWKS endpoint |
| Event Publishing | Transactional outbox table → message broker |
| File Storage | S3-compatible object storage |
| Search | PostgreSQL tsvector with GIN indexes |

---

## 2. Authentication & Authorization

### 2.1 Authentication Flow

iConnect does not authenticate users directly. Authentication is delegated to the shared Amazon Cognito user pool managed by iPersonnel. Every request must carry a valid Cognito JWT in the Authorization header.

```
Authorization: Bearer <cognito_id_token>
```

**Token requirements:**
- `alg`: RS256
- `iss`: `https://cognito-idp.<region>.amazonaws.com/<pool_id>`
- `aud`: `<iconnect_app_client_id>`
- `exp`: must not be in the past

### 2.2 JWT Claim Structure

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| sub | UUID | Y | Cognito subject — maps to iPersonnel employee_id (used as user_id everywhere in iConnect) |
| tenant_id | UUID | Y | Tenant identifier — scopes ALL database queries |
| scope | string | Y | Space-delimited permission scopes set by iPersonnel |
| email | string | Y | User email — used by notification dispatch only |
| cognito:groups | string[] | N | Role group membership — informational only; scopes are authoritative |

### 2.3 Permission Scope Reference

| Scope | Capabilities Granted |
|-------|---------------------|
| ic.attendance.write | POST check-in and check-out |
| ic.attendance.read | Read own attendance history |
| ic.announcements.read | View announcements targeted to the user |
| ic.announcements.publish | Create, schedule, publish, and archive announcements |
| ic.kb.read | View published KB articles |
| ic.kb.article.manage | Create, publish, and archive KB articles |
| ic.blogs.read | View published blog posts |
| ic.blogs.write | Create, publish, and manage own blog posts |
| ic.surveys.respond | Submit responses to surveys and polls |
| ic.surveys.author | Create surveys/polls, view results, export data |
| ic.news.read | View external news feed |
| ic.notifications.read | Read and configure own notifications |
| ic.admin | Full Admin Center access — all governance operations |

### 2.4 Authorization Rules

**GOVERNANCE — FROZEN**

Roles and scopes are defined ONLY in iPersonnel. iConnect does not define roles, does not store role definitions, and never modifies JWT claims. iConnect is a scope enforcer only.

| Rule | Enforcement |
|------|-------------|
| Fail-Closed | Any exception or indeterminate result during scope evaluation returns 403. Never defaults to allow. |
| Deny-Wins | If any applicable policy yields DENY, access is blocked regardless of any other policy granting it. |
| Missing scope | Returns 403 with SCOPE_INSUFFICIENT error code. Required scope name included in response. |
| Expired token | Returns 401. Client must refresh token and retry. |
| Cross-tenant attempt | Impossible by design — tenant_id from JWT is the only accepted tenant context. |

---

## 3. Global Response Format

### 3.1 Success Envelope

```json
{
  "success": true,
  "data": { ... } | [ ... ] | null,
  "meta": {
    "request_id": "uuid-v4",
    "timestamp": "2026-02-12T09:15:00Z",
    "version": "1.0"
  }
}
```

### 3.2 Paginated Envelope

```json
{
  "success": true,
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "per_page": 20,
    "total_items": 142,
    "total_pages": 8,
    "has_next": true,
    "has_prev": false
  },
  "meta": { "request_id": "...", "timestamp": "...", "version": "1.0" }
}
```

### 3.3 HTTP Status Codes

| Status | Semantics |
|--------|-----------|
| 200 OK | Request succeeded. data contains the result. |
| 201 Created | Resource created. data contains the new resource. Location header set. |
| 204 No Content | Action succeeded with no body (DELETE, mark-as-read). |
| 400 Bad Request | Input validation failed. errors array populated. |
| 401 Unauthorized | JWT missing, expired, or invalid signature. |
| 403 Forbidden | JWT valid but required scope absent. Fail-closed triggered. |
| 404 Not Found | Resource does not exist in caller's tenant scope. |
| 409 Conflict | State conflict — duplicate check-in, duplicate vote, etc. |
| 422 Unprocessable | Business rule violation — e.g. publish survey with no questions. |
| 429 Too Many Req | Rate limit exceeded. Retry-After header set. |
| 500 Server Error | Unexpected failure. request_id included for support correlation. |
| 503 Unavailable | Upstream dependency (iPersonnel, Cognito) unreachable. |

---

## 4. Error Response Standard

### 4.1 Error Envelope

```json
{
  "success": false,
  "error": {
    "code": "ANNOUNCEMENT_NOT_FOUND",
    "message": "The requested announcement does not exist or is not accessible.",
    "field": "announcement_id"
  },
  "errors": [
    { "field": "title", "code": "REQUIRED", "message": "Title is required." }
  ],
  "meta": { "request_id": "...", "timestamp": "...", "version": "1.0" }
}
```

### 4.2 Error Code Reference

| Error Code | Description |
|------------|-------------|
| VALIDATION_ERROR | Input validation failed. See errors[] array for field-level detail. |
| REQUIRED | A required field is missing or null. |
| INVALID_FORMAT | Field does not match expected format or enum value. |
| INVALID_STATE_TRANSITION | Attempted lifecycle transition is not permitted. |
| DUPLICATE_SESSION | Check-in attempted when an active session already exists. |
| ALREADY_VOTED | User has already cast a vote on this poll. |
| ALREADY_RESPONDED | User has already submitted a response to this survey. |
| RESOURCE_NOT_FOUND | Entity does not exist within the caller's tenant scope. |
| SCOPE_INSUFFICIENT | Required scope not present in JWT. Field: required_scope. |
| TOKEN_EXPIRED | JWT exp claim is in the past. |
| TOKEN_INVALID | JWT signature failed or claims are malformed. |
| RATE_LIMITED | Rate limit exceeded. See Retry-After header. |
| DEPENDENCY_UNAVAILABLE | Upstream service unavailable (iPersonnel, SES, etc.). |
| INTERNAL_ERROR | Unexpected server-side failure. Correlate via request_id. |

---

## 5. Pagination & Filtering Model

### 5.1 Standard Pagination Parameters

| Parameter | Description |
|-----------|-------------|
| page | Page number (1-based). Default: 1. |
| per_page | Items per page. Default: 20. Max: 100. |
| sort_by | Field to sort on. Varies per endpoint. Default: created_at. |
| sort_order | asc or desc. Default: desc. |

**Example:**
```
GET /v1/announcements?page=2&per_page=25&sort_by=published_at&sort_order=desc
```

### 5.2 Common Filter Parameters

| Parameter | Description |
|-----------|-------------|
| status | Lifecycle status. Comma-separated: status=active,archived |
| category | Category enum value. |
| author_id | Author user UUID. |
| tag | Tag slug. Repeatable: tag=ai&tag=cloud |
| q | Full-text search query string. |
| from_date | ISO 8601 date — records on or after this date. |
| to_date | ISO 8601 date — records on or before this date. |
| department_id | iPersonnel department UUID for audience-scoped endpoints. |

### 5.3 Cursor-Based Pagination (Notifications)

```
GET /v1/notifications?limit=50&cursor=<opaque_cursor>
```

**Response:**
```json
"pagination": { "next_cursor": "eyJpZCI6...", "has_more": true }
```

---

## 6. Module APIs

### 6.1 Attendance

The Attendance module captures employee check-in and check-out. All timestamps are captured server-side at the moment the API request is received. Geolocation is provided by the client and is optional.

#### 6.1.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| POST | /v1/attendance/check-in | Record a check-in for the authenticated user | ic.attendance.write |
| POST | /v1/attendance/check-out | Close the active session with a check-out | ic.attendance.write |
| GET | /v1/attendance/status | Return current session state for the user | ic.attendance.read |
| GET | /v1/attendance/history | Paginated check-in/out history (last 14 days) | ic.attendance.read |
| GET | /v1/attendance/{session_id} | Retrieve a single attendance session | ic.attendance.read |

#### 6.1.2 POST /v1/attendance/check-in

**Request Body**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| latitude | number\|null | N | GPS latitude. Null means location not captured. |
| longitude | number\|null | N | GPS longitude. |
| address | string\|null | N | Human-readable address resolved client-side. Max 500 chars. |

**Response — 201 Created**

```json
{
  "success": true,
  "data": {
    "session_id": "uuid",
    "status": "open",
    "session_date": "2026-02-12",
    "check_in_at": "2026-02-12T09:05:23Z",
    "check_in_address": "4th Floor, Tower B, Hyderabad",
    "location_captured": true
  }
}
```

**Error Cases**

| Condition | Response |
|-----------|----------|
| Active session already exists today | 409 DUPLICATE_SESSION with prior check_in_at |
| Already checked in and out today | 409 DUPLICATE_SESSION — hard block for Phase 1 |
| JWT missing ic.attendance.write | 403 SCOPE_INSUFFICIENT |

**Event Emitted**

AttendanceRecorded event (subtype: check_in) is written to `ic.domain_event_outbox` in the same transaction. The outbox dispatcher delivers it to iPersonnel asynchronously. Emission failure does not block the API response.

#### 6.1.3 POST /v1/attendance/check-out

**Request Body**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| latitude | number\|null | N | GPS latitude at checkout. |
| longitude | number\|null | N | GPS longitude at checkout. |
| address | string\|null | N | Human-readable address. Max 500 chars. |

**Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "session_id": "uuid",
    "status": "closed",
    "check_in_at": "2026-02-12T09:05:23Z",
    "check_out_at": "2026-02-12T18:32:10Z",
    "duration_minutes": 567
  }
}
```

**Error Cases**

| Condition | Response |
|-----------|----------|
| No open session exists | 409 with message: No active check-in session found |
| JWT missing ic.attendance.write | 403 SCOPE_INSUFFICIENT |

#### 6.1.4 GET /v1/attendance/history

**Query Parameters**

| Parameter | Description |
|-----------|-------------|
| days | Number of days to look back. Default: 14. Max: 30. |
| page | Page number (standard pagination). |
| per_page | Items per page. Default: 20. |

**Response — Session History Object**

```json
{
  "session_id": "uuid",
  "session_date": "2026-02-11",
  "status": "closed",
  "check_in_at": "2026-02-11T08:58:00Z",
  "check_in_address": "Office, Hyderabad",
  "check_out_at": "2026-02-11T18:10:00Z",
  "check_out_address": "Office, Hyderabad",
  "duration_minutes": 552
}
```

---

### 6.2 Announcements

The Announcements module manages corporate communications with full lifecycle management, audience targeting, and optional acknowledgment tracking.

#### 6.2.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/announcements | List active announcements for authenticated user | ic.announcements.read |
| POST | /v1/announcements | Create announcement (saved as draft) | ic.announcements.publish |
| GET | /v1/announcements/{id} | Retrieve single announcement | ic.announcements.read |
| PUT | /v1/announcements/{id} | Replace announcement (draft/scheduled only) | ic.announcements.publish |
| PATCH | /v1/announcements/{id}/publish | Transition to active | ic.announcements.publish |
| PATCH | /v1/announcements/{id}/schedule | Set future publish date | ic.announcements.publish |
| PATCH | /v1/announcements/{id}/archive | Archive announcement | ic.announcements.publish |
| DELETE | /v1/announcements/{id} | Permanently delete (IC.Admin only) | ic.admin |
| POST | /v1/announcements/{id}/acknowledge | Record user acknowledgment | ic.announcements.read |
| GET | /v1/announcements/{id}/acknowledgments | View acknowledgment tracking | ic.announcements.publish |

#### 6.2.2 POST /v1/announcements

**Request Body**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| title | string | Y | 1–500 chars. |
| body | string | Y | Rich text (HTML subset, server-sanitized). Min 10 chars. |
| category | enum | Y | policy \| event \| alert \| general |
| requires_acknowledgment | boolean | N | Default: false. |
| audience | object[] | Y | Array of audience targeting rules. Min 1 entry. |
| scheduled_at | ISO 8601\|null | N | Sets status to scheduled when provided. |
| expires_at | ISO 8601\|null | N | Auto-archive timestamp. |
| auto_archive_days | integer | N | 30–1825. Default: 90. |

**Audience Rule Object**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| type | enum | Y | all \| segment \| department \| location \| user |
| segment_id | UUID\|null | N | Required when type = segment. |
| ref_id | UUID\|null | N | iPersonnel UUID when type is department, location, or user. |

**Response — 201 Created**

```json
{
  "success": true,
  "data": {
    "announcement_id": "uuid",
    "title": "Q1 All-Hands — March 15",
    "status": "draft",
    "category": "event",
    "requires_acknowledgment": false,
    "author_user_id": "uuid",
    "created_at": "2026-02-12T10:00:00Z"
  }
}
```

#### 6.2.3 PATCH /v1/announcements/{id}/publish

Transitions from draft or scheduled to active. Returns 422 if announcement has no audience configured. Emits AnnouncementPublished event.

```json
{
  "success": true,
  "data": {
    "announcement_id": "uuid",
    "status": "active",
    "published_at": "2026-02-12T10:05:00Z"
  }
}
```

#### 6.2.4 PATCH /v1/announcements/{id}/schedule

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| scheduled_at | ISO 8601 | Y | Future UTC datetime to publish. Must be at least 5 minutes in the future. |

#### 6.2.5 POST /v1/announcements/{id}/acknowledge

Records acknowledgment for the authenticated user. Idempotent — calling twice returns 200 without error.

```json
{
  "success": true,
  "data": { "acknowledged_at": "2026-02-12T11:00:00Z" }
}
```

#### 6.2.6 GET /v1/announcements/{id}/acknowledgments

Returns aggregated read and acknowledgment tracking. Requires ic.announcements.publish scope.

```json
{
  "success": true,
  "data": {
    "total_targeted": 150,
    "total_viewed": 122,
    "total_acknowledged": 98,
    "pending_count": 52
  }
}
```

---

### 6.3 Knowledge Base

The Knowledge Base provides a categorized, searchable repository of policy and reference articles. Content follows a Draft to Published workflow.

#### 6.3.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/kb/categories | List KB categories as a hierarchical tree | ic.kb.read |
| POST | /v1/kb/categories | Create a new category | ic.kb.article.manage |
| PUT | /v1/kb/categories/{id} | Update category name or order | ic.kb.article.manage |
| GET | /v1/kb/articles | List and search published articles | ic.kb.read |
| POST | /v1/kb/articles | Create a new article (draft) | ic.kb.article.manage |
| GET | /v1/kb/articles/{id} | Retrieve single article with full body | ic.kb.read |
| PUT | /v1/kb/articles/{id} | Replace article content | ic.kb.article.manage |
| PATCH | /v1/kb/articles/{id}/publish | Publish a draft article | ic.kb.article.manage |
| PATCH | /v1/kb/articles/{id}/archive | Archive an article | ic.kb.article.manage |
| GET | /v1/kb/tags | List all tenant tags | ic.kb.read |

#### 6.3.2 POST /v1/kb/articles

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| category_id | UUID | Y | Must be an active category belonging to the tenant. |
| title | string | Y | 1–500 chars. |
| body | string | Y | Rich text body. Min 20 chars. |
| tags | string[] | N | Tag slugs. Tags auto-created if they do not exist. |
| review_date | date\|null | N | ISO 8601 date. Author notified 7 days before. |

#### 6.3.3 GET /v1/kb/articles — Search

**Query Parameters**

| Parameter | Description |
|-----------|-------------|
| q | Full-text keyword search (title weight A, body weight B). |
| category_id | Filter to a specific category UUID. |
| tag | Filter by tag slug. Repeatable. |
| status | draft \| published \| archived. Default: published. |
| sort_by | published_at \| view_count \| title. Default: published_at. |

**Article Summary Response Object**

```json
{
  "article_id": "uuid",
  "title": "How to Apply for Leave",
  "category": { "category_id": "uuid", "name": "Leave & Attendance" },
  "tags": ["leave","hr"],
  "author_user_id": "uuid",
  "status": "published",
  "published_at": "2026-01-15T08:00:00Z",
  "view_count": 234,
  "review_date": "2026-07-15"
}
```

---

### 6.4 Blogs

The Blogs module provides an internal publishing platform with optional AI writing assistance. Phase 1 does not include comments or likes — sharing only.

#### 6.4.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/blogs | Published blog feed (paginated, newest first) | ic.blogs.read |
| POST | /v1/blogs | Create a blog post (draft) | ic.blogs.write |
| GET | /v1/blogs/{id} | Retrieve single blog post with full body | ic.blogs.read |
| PUT | /v1/blogs/{id} | Replace post content | ic.blogs.write |
| PATCH | /v1/blogs/{id}/publish | Publish a draft post | ic.blogs.write |
| PATCH | /v1/blogs/{id}/archive | Archive a post | ic.blogs.write |
| DELETE | /v1/blogs/{id} | Soft-delete (author or IC.Admin) | ic.blogs.write |
| POST | /v1/blogs/{id}/ai-assist | Request AI writing assistance | ic.blogs.write |
| PATCH | /v1/blogs/{id}/feature | Toggle featured flag | ic.announcements.publish |
| GET | /v1/blogs/authors/{user_id} | All published posts by an author | ic.blogs.read |

#### 6.4.2 POST /v1/blogs

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| title | string | Y | 1–500 chars. |
| body | string | Y | Rich text. Min 20 chars. |
| tags | string[] | N | Tag slugs. |
| cover_image_key | string\|null | N | Pre-uploaded S3 object key. Server-validated. |

#### 6.4.3 POST /v1/blogs/{id}/ai-assist

Requests AI assistance. The result is returned to the caller and is never automatically applied to the post. All invocations are logged to `ic.ai_action_log` before the response is sent.

**Request Body**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| action | enum | Y | draft_generate \| rewrite \| summarize \| tag_suggest \| grammar |
| input_text | string\|null | N | Required for rewrite, summarize, grammar. Max 10,000 chars. |
| topic_or_outline | string\|null | N | Required for draft_generate. Max 2,000 chars. |

**Response — 200 OK**

```json
{
  "success": true,
  "data": {
    "action": "rewrite",
    "result_text": "Improved version of the submitted text...",
    "tag_suggestions": ["engineering","process"],
    "log_id": 4821
  }
}
```

**Audit Compliance**

Every AI assist invocation is written to `ic.ai_action_log` (write-once, append-only). Logging is synchronous and occurs within the same request. The `log_id` is returned to the caller for traceability.

---

### 6.5 Surveys

The Surveys module supports multi-question surveys with configurable anonymity, audience targeting, and aggregated result reporting.

#### 6.5.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/surveys | Surveys visible to authenticated user | ic.surveys.respond |
| POST | /v1/surveys | Create a survey | ic.surveys.author |
| GET | /v1/surveys/{id} | Retrieve survey with questions | ic.surveys.respond |
| PUT | /v1/surveys/{id} | Replace survey (draft only) | ic.surveys.author |
| PATCH | /v1/surveys/{id}/publish | Publish survey to audience | ic.surveys.author |
| PATCH | /v1/surveys/{id}/close | Close to new responses | ic.surveys.author |
| POST | /v1/surveys/{id}/responses | Submit a survey response | ic.surveys.respond |
| PATCH | /v1/surveys/{id}/responses/{rid} | Edit draft or recent response | ic.surveys.respond |
| GET | /v1/surveys/{id}/results | Aggregated results | ic.surveys.author |
| GET | /v1/surveys/{id}/results/export | Download responses as CSV | ic.surveys.author |

#### 6.5.2 POST /v1/surveys

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| title | string | Y | 1–500 chars. |
| description | string | N | Max 2,000 chars. |
| is_anonymous | boolean | N | Default: false. When true, no user_id stored with responses. |
| allow_response_edit | boolean | N | Default: false. |
| response_edit_window_hours | integer | N | Default: 24. Max: 168. |
| closes_at | ISO 8601\|null | N | Auto-close timestamp. |
| audience | object[] | Y | Array of { segment_id: UUID }. |
| questions | object[] | Y | Ordered question objects. Min 1. |

**Question Object**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| question_text | string | Y | Max 1,000 chars. |
| question_type | enum | Y | multiple_choice \| checkbox \| short_text \| long_text \| rating \| yes_no |
| is_required | boolean | N | Default: true. |
| help_text | string\|null | N | Max 500 chars. |
| display_order | integer | N | 0-based render order. |
| options | object[] | N | Required for multiple_choice and checkbox types. |

#### 6.5.3 POST /v1/surveys/{id}/responses

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| answers | object[] | Y | Array of answer objects — one per question attempted. |
| is_draft | boolean | N | Default: false. True saves without final submission. |

**Answer Object**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| question_id | UUID | Y | Must belong to this survey. |
| text_value | string\|null | N | For short_text and long_text questions. |
| rating_value | integer\|null | N | 1–5. For rating questions. |
| selected_option_ids | UUID[] | N | One or more option UUIDs. For multiple_choice and checkbox. |

#### 6.5.4 GET /v1/surveys/{id}/results

```json
{
  "success": true,
  "data": {
    "survey_id": "uuid",
    "total_targeted": 120,
    "total_submitted": 87,
    "response_rate_pct": 72.5,
    "questions": [
      {
        "question_id": "uuid",
        "question_type": "rating",
        "average_score": 3.8,
        "distribution": {"1":2,"2":5,"3":20,"4":35,"5":25}
      },
      {
        "question_id": "uuid",
        "question_type": "checkbox",
        "option_counts": [
          {"option_id":"uuid","text":"Slack","count":70,"pct":80.5}
        ]
      }
    ]
  }
}
```

---

### 6.6 Polls

The Polls module provides quick single-question polls with live vote counts and one-vote-per-user enforcement.

#### 6.6.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/polls | Active polls for authenticated user | ic.surveys.respond |
| POST | /v1/polls | Create a poll | ic.surveys.author |
| GET | /v1/polls/{id} | Poll detail with options and user vote state | ic.surveys.respond |
| PATCH | /v1/polls/{id}/activate | Draft to active | ic.surveys.author |
| PATCH | /v1/polls/{id}/close | Close poll | ic.surveys.author |
| POST | /v1/polls/{id}/vote | Cast a vote | ic.surveys.respond |
| GET | /v1/polls/{id}/results | Vote counts and percentages | ic.surveys.respond |

#### 6.6.2 POST /v1/polls

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| question_text | string | Y | Max 1,000 chars. |
| options | string[] | Y | 2–10 option texts. Each max 500 chars. |
| show_results_before_close | boolean | N | Default: true. |
| closes_at | ISO 8601\|null | N | Auto-close timestamp. |
| audience | object[] | Y | Array of { segment_id: UUID }. |

#### 6.6.3 POST /v1/polls/{id}/vote

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| option_id | UUID | Y | The poll_option UUID to vote for. Must belong to this poll. |

**Response — 200 OK with Live Results**

```json
{
  "success": true,
  "data": {
    "voted_at": "2026-02-12T14:33:00Z",
    "option_id": "uuid",
    "results": [
      {"option_id":"uuid","text":"Friday", "vote_count":42,"pct":58.3},
      {"option_id":"uuid","text":"Saturday","vote_count":30,"pct":41.7}
    ]
  }
}
```

**Error Cases**

| Condition | Response |
|-----------|----------|
| Already voted | 409 ALREADY_VOTED |
| Poll is closed or draft | 422 INVALID_STATE_TRANSITION |
| option_id not in poll | 400 VALIDATION_ERROR |

---

### 6.7 Notifications

The Notifications module delivers per-user in-app and email notifications and exposes preference management APIs.

#### 6.7.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/notifications | List notifications (cursor-paginated) | ic.notifications.read |
| GET | /v1/notifications/unread-count | Unread count for bell icon badge | ic.notifications.read |
| PATCH | /v1/notifications/{id}/read | Mark single notification as read | ic.notifications.read |
| POST | /v1/notifications/read-all | Mark all notifications as read | ic.notifications.read |
| GET | /v1/notifications/preferences | Retrieve all notification preferences | ic.notifications.read |
| PUT | /v1/notifications/preferences | Replace all notification preferences | ic.notifications.read |
| PATCH | /v1/notifications/preferences/{category} | Update single category preference | ic.notifications.read |

#### 6.7.2 GET /v1/notifications

**Query Parameters**

| Parameter | Description |
|-----------|-------------|
| limit | Items per page. Default: 50. Max: 100. |
| cursor | Opaque cursor from previous response. |
| category | announcement \| blog \| survey \| poll \| approval \| system |
| unread | true — return only unread. Default: all. |

**Notification Object**

```json
{
  "notification_id": "uuid",
  "category": "announcement",
  "title": "New announcement: Q1 All-Hands Meeting",
  "body": "Published by HR Team.",
  "entity_type": "announcement",
  "entity_id": "uuid",
  "is_read": false,
  "created_at": "2026-02-12T10:05:00Z"
}
```

#### 6.7.3 PUT /v1/notifications/preferences

```json
{
  "preferences": [
    {
      "category": "announcement",
      "in_app_enabled": true,
      "email_mode": "daily_digest",
      "quiet_hours_start": "20:00",
      "quiet_hours_end": "08:00"
    },
    {"category": "survey", "in_app_enabled": true, "email_mode": "immediate"}
  ]
}
```

**email_mode values**

| Value | Behavior |
|-------|----------|
| off | No email notifications for this category. |
| immediate | Email sent at time of event. |
| daily_digest | Batched and sent at user's chosen digest time. |
| weekly_digest | Batched and sent on user's chosen digest day. |

**System Alert Override**

Preferences for category `system` are stored but the `email_mode` override is ignored. System alert emails are always delivered immediately and cannot be suppressed.

---

### 6.8 External News Feed

The News Feed module exposes read-only access to externally fetched article metadata. No user-generated content. All articles link to their original external URLs.

#### 6.8.1 Endpoint Summary

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/news/articles | List active news articles (paginated) | ic.news.read |
| GET | /v1/news/articles/{id} | Single article metadata | ic.news.read |
| GET | /v1/news/sources | List configured sources (admin) | ic.admin |
| POST | /v1/news/sources | Add a new source | ic.admin |
| PUT | /v1/news/sources/{id} | Update source config | ic.admin |
| PATCH | /v1/news/sources/{id}/deactivate | Disable source | ic.admin |
| POST | /v1/news/sources/{id}/refresh | Trigger immediate fetch | ic.admin |

#### 6.8.2 GET /v1/news/articles

**Query Parameters**

| Parameter | Description |
|-----------|-------------|
| category | Interest category (e.g. AI, Finance, Startups, HR Trends). |
| source_id | Filter by news source UUID. |
| from_date | Articles published on or after this ISO 8601 date. |
| sort_by | published_at \| fetched_at. Default: published_at. |

**Article Metadata Object**

```json
{
  "article_id": "uuid",
  "source": { "source_id": "uuid", "name": "TechCrunch AI" },
  "title": "Google unveils next-gen AI reasoning chip",
  "summary": "A 2–3 sentence AI-generated overview of the article content.",
  "original_url": "https://techcrunch.com/2026/02/11/...",
  "category": "AI",
  "published_at": "2026-02-11T14:00:00Z"
}
```

#### 6.8.3 POST /v1/news/sources

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| name | string | Y | Display name. Max 200 chars. |
| feed_url | string | Y | RSS or Atom URL. Validated as reachable at creation time. |
| category | string | Y | Interest area label (e.g. AI, Finance). |
| fetch_interval_hours | integer | N | 1–24. Default: 6. |

---

### 6.9 Admin Center

The Admin Center provides governance APIs for content management, audience segment management, moderation, audit log access, and tenant settings. All Admin Center endpoints require `ic.admin` scope unless explicitly noted.

#### 6.9.1 Content Management

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/admin/content | All content with status and type filters | ic.admin |
| PATCH | /v1/admin/content/{type}/{id}/owner | Reassign to a new author | ic.admin |
| PATCH | /v1/admin/content/{type}/{id}/force-archive | Immediately archive | ic.admin |
| POST | /v1/admin/content/{type}/{id}/legal-hold | Apply legal hold | ic.admin |
| DELETE | /v1/admin/content/{type}/{id}/legal-hold | Release legal hold | ic.admin |
| POST | /v1/admin/content/bulk | Bulk: archive, tag, or export | ic.admin |

**Bulk Action Request**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| action | enum | Y | archive \| add_tag \| remove_tag \| export |
| content_type | enum | Y | announcement \| kb_article \| blog_post |
| ids | UUID[] | Y | Array of resource IDs to act on. Max 100 per request. |
| tag_slug | string | N | Required for add_tag and remove_tag actions. |

#### 6.9.2 Audience Segments

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/admin/segments | List all segments | ic.admin |
| POST | /v1/admin/segments | Create custom segment | ic.admin |
| GET | /v1/admin/segments/{id} | Retrieve segment definition | ic.admin |
| PUT | /v1/admin/segments/{id} | Replace segment criteria | ic.admin |
| DELETE | /v1/admin/segments/{id} | Soft-delete segment | ic.admin |
| GET | /v1/admin/segments/{id}/preview | Preview membership (count + sample list) | ic.admin |

**Segment Fields**

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| name | string | Y | Unique segment name. Max 200 chars. |
| description | string | N | Max 500 chars. |
| segment_type | enum | Y | predefined \| custom \| dynamic |
| criteria | object | N | { department_ids[], location_ids[], grade_min, grade_max, hire_days_max } |

#### 6.9.3 Moderation

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/admin/moderation/flags | Pending moderation queue | ic.admin |
| PATCH | /v1/admin/moderation/flags/{id}/approve | Clear flag, content visible | ic.admin |
| PATCH | /v1/admin/moderation/flags/{id}/hide | Hide content from public | ic.admin |
| PATCH | /v1/admin/moderation/flags/{id}/delete | Permanently delete content | ic.admin |
| GET | /v1/admin/moderation/rules | List keyword rules | ic.admin |
| POST | /v1/admin/moderation/rules | Create keyword rule | ic.admin |
| DELETE | /v1/admin/moderation/rules/{id} | Remove keyword rule | ic.admin |

Moderation actions on flags (hide, delete) require a mandatory `justification` field. The justification is recorded in the `ic.audit_log` entry.

#### 6.9.4 Audit Log

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/admin/audit-log | Query audit log entries with filters | ic.admin |
| GET | /v1/admin/audit-log/export | Export filtered entries as CSV | ic.admin |

**GET /v1/admin/audit-log — Query Parameters**

| Parameter | Description |
|-----------|-------------|
| user_id | Filter by actor UUID. |
| action | Comma-separated: CREATE,UPDATE,DELETE,PUBLISH,ARCHIVE,ACKNOWLEDGE,DENY |
| resource_type | Entity name: announcement, blog_post, kb_article, survey, poll, etc. |
| resource_id | Specific entity UUID. |
| outcome | success \| denied \| error |
| from_date | ISO 8601 start datetime. |
| to_date | ISO 8601 end datetime. |

**Audit Log Entry Object**

```json
{
  "log_id": 48291,
  "user_id": "uuid",
  "action": "DELETE",
  "resource_type": "announcement",
  "resource_id": "uuid",
  "outcome": "success",
  "ip_address": "10.0.1.42",
  "request_id": "uuid",
  "created_at": "2026-02-12T11:30:00Z"
}
```

#### 6.9.5 App Settings

| Method | Endpoint | Description | Required Scope |
|--------|----------|-------------|----------------|
| GET | /v1/admin/settings | List all tenant settings | ic.admin |
| GET | /v1/admin/settings/{key} | Single setting value | ic.admin |
| PUT | /v1/admin/settings/{key} | Set or replace a setting | ic.admin |

---

## 7. Events Emitted

All domain events are written to `ic.domain_event_outbox` in the same database transaction as the triggering write. An asynchronous dispatcher publishes them to the configured message broker. Emission failure does not affect the API response.

### 7.1 AttendanceRecorded

Emitted on every successful check-in or check-out. Consumed by iPersonnel to update the official attendance ledger.

```json
{
  "event_type": "AttendanceRecorded",
  "aggregate_type": "attendance_session",
  "aggregate_id": "<session_id>",
  "payload": {
    "tenant_id": "uuid",
    "user_id": "uuid",
    "event_subtype": "check_in | check_out",
    "timestamp": "2026-02-12T09:05:23Z",
    "session_date": "2026-02-12",
    "location_captured": true,
    "latitude": 17.385044,
    "longitude": 78.486671
  }
}
```

### 7.2 AnnouncementPublished

Emitted when an announcement transitions to active state. Consumed by the iConnect notification service to fan out in-app and email alerts to the targeted audience.

```json
{
  "event_type": "AnnouncementPublished",
  "aggregate_type": "announcement",
  "aggregate_id": "<announcement_id>",
  "payload": {
    "tenant_id": "uuid",
    "announcement_id": "uuid",
    "title": "string",
    "author_user_id": "uuid",
    "category": "event",
    "published_at": "2026-02-12T10:05:00Z",
    "audience_rules": [ { "type": "segment", "segment_id": "uuid" } ]
  }
}
```

### 7.3 AcknowledgmentReceived

Emitted when a user acknowledges an announcement. Consumed by iConnect to update acknowledgment counters.

```json
{
  "event_type": "AcknowledgmentReceived",
  "payload": {
    "tenant_id": "uuid",
    "announcement_id": "uuid",
    "user_id": "uuid",
    "action": "acknowledged",
    "timestamp": "2026-02-12T11:00:00Z"
  }
}
```

### 7.4 SurveyPublished

Emitted when a survey is published. Consumed by iConnect notification service to alert targeted respondents.

```json
{
  "event_type": "SurveyPublished",
  "payload": {
    "tenant_id": "uuid",
    "survey_id": "uuid",
    "title": "Q1 Engagement Survey",
    "author_user_id": "uuid",
    "published_at": "2026-02-12T10:00:00Z",
    "closes_at": "2026-02-19T10:00:00Z",
    "audience_segment_ids": ["uuid"]
  }
}
```

### 7.5 ResponseSubmitted

Emitted when a survey response is submitted. Used to update response rate counters.

```json
{
  "event_type": "ResponseSubmitted",
  "payload": {
    "tenant_id": "uuid",
    "survey_id": "uuid",
    "response_id": "uuid",
    "respondent_user_id": "uuid | null",
    "submitted_at": "2026-02-14T09:20:00Z"
  }
}
```

**Event Consumers**

| Event | Primary Consumer |
|-------|------------------|
| AttendanceRecorded | iPersonnel — official attendance ledger update |
| AnnouncementPublished | iConnect notification service — fan-out to audience |
| AcknowledgmentReceived | iConnect — acknowledgment counter update |
| SurveyPublished | iConnect notification service — alert respondents |
| ResponseSubmitted | iConnect — response rate counter update |

---

## 8. Security Enforcement Rules

These rules apply to every request and are non-negotiable. They are implemented in FastAPI middleware and execute before any handler or database query.

### 8.1 Request Processing Pipeline

1. **TLS termination.** Reject any non-HTTPS connection at the load balancer before reaching FastAPI.
2. **Rate limiting.** Check per-IP and per-user_id counters. Return 429 with Retry-After header if exceeded.
3. **JWT extraction.** Read `Authorization: Bearer <token>`. If absent or malformed: return 401 immediately.
4. **JWT signature verification.** Validate using Cognito JWKS (cached with 5-minute TTL). If invalid: return 401.
5. **JWT claims validation.** Verify exp, iss, aud, and presence of sub, tenant_id, scope. Any failure: return 401.
6. **Scope check.** Evaluate required scope against JWT scope claim. If absent: return 403. Write DENY entry to `ic.audit_log` in auto-commit transaction.
7. **Tenant injection.** Extract tenant_id from JWT. Inject into all ORM queries as a mandatory predicate. Caller cannot override.
8. **Input validation.** Run Pydantic model validation. Return 400 with errors[] if any field fails.
9. **Business logic execution.** Run handler. On any unhandled exception: return 500, log to `ic.audit_log` with outcome=error.

### 8.2 Rate Limiting Tiers

| Scope / Tier | Limit |
|--------------|-------|
| Unauthenticated (any IP) | 100 requests / minute / IP |
| Standard authenticated user | 600 requests / minute / user_id |
| Write operations (POST/PUT/PATCH/DELETE) | 120 requests / minute / user_id |
| AI assist endpoint | 20 requests / minute / user_id |
| Admin endpoints (ic.admin scope) | 300 requests / minute / user_id |

### 8.3 Tenant Isolation Enforcement

| Enforcement Point | Mechanism |
|-------------------|-----------|
| All SELECT | `WHERE tenant_id = :jwt_tenant_id` added by ORM before execution |
| All INSERT | `tenant_id` column set from JWT claim only — never from request body |
| All UPDATE / DELETE | `WHERE tenant_id = :jwt_tenant_id AND id = :path_id` |
| Cross-module joins | All joined tables include tenant_id predicate |
| Segment resolution | Audience criteria resolved against iPersonnel API scoped to tenant |

### 8.4 Input Sanitization Rules

- String inputs trimmed of leading/trailing whitespace server-side before validation.
- Rich text fields (body in announcements, KB articles, blog posts) are sanitized using a strict server-side HTML allowlist. Disallowed tags are stripped silently.
- UUID path parameters are validated as RFC 4122 v4 format before any database query executes.
- ISO 8601 datetime parameters must include timezone offset (UTC). Naive timestamps are rejected with 400.
- Object storage key references (`cover_image_key`) are validated against the tenant's S3 bucket prefix. Cross-tenant key references return 400.

---

## 9. Audit Logging Rules

The audit log is the compliance backbone of iConnect. Every write operation and every authorization denial generates an immutable log entry. The `ic.audit_log` table is append-only and cannot be modified by any application role.

### 9.1 Operations That MUST Produce Audit Entries

| Operation | audit_action Value |
|-----------|-------------------|
| Check-in or check-out | CREATE |
| Create any resource | CREATE |
| Update any resource | UPDATE |
| Publish announcement, KB article, blog post, survey, poll | PUBLISH |
| Archive any resource | ARCHIVE |
| Permanently delete any resource | DELETE |
| Acknowledge an announcement | ACKNOWLEDGE |
| Submit a survey response | CREATE |
| Cast a poll vote | CREATE |
| Scope check fails (403 returned) | DENY |
| Admin moderation action | UPDATE or DELETE |
| Admin override of content owner | UPDATE |
| Legal hold set or released | UPDATE |
| Bulk action — one entry per affected resource | Matches individual action type |
| Audit log export | VIEW |

### 9.2 Mandatory Audit Entry Fields

| Field | Type | Req? | Description |
|-------|------|------|-------------|
| log_id | BIGSERIAL | Y | Auto-incremented. Never gaps. |
| tenant_id | UUID | Y | From JWT. Never null. |
| user_id | UUID | Y | From JWT sub claim. |
| action | enum | Y | CREATE\|UPDATE\|DELETE\|PUBLISH\|ARCHIVE\|ACKNOWLEDGE\|VIEW\|DENY |
| resource_type | string | Y | Logical entity name (announcement, kb_article, blog_post, etc.) |
| resource_id | UUID\|null | N | Null for list-level or bulk operations. |
| outcome | enum | Y | success \| denied \| error |
| ip_address | INET | Y | Remote IP from request (X-Forwarded-For resolved). |
| request_id | UUID | Y | Per-request UUID. Matches X-Request-ID response header. |
| created_at | TIMESTAMPTZ | Y | Server timestamp. Never supplied by caller. |

### 9.3 Immutability and Retention

- The application DB role (`ic_app_user`) has INSERT and SELECT only on `ic.audit_log`. UPDATE and DELETE are revoked at the PostgreSQL role level.
- Audit entries for successful writes are in the same DB transaction as the write. If the write rolls back, the audit entry rolls back too.
- Audit entries for DENY outcomes are written in a separate auto-commit transaction so that rejections are always recorded.
- **Retention minimum:** 7 years. Year-based table partitions older than 7 years are moved to cold object storage. They are never deleted.
- Exports via `/v1/admin/audit-log/export` generate a VIEW audit entry for the export operation itself.

---

## 10. Versioning Strategy

### 10.1 URL Path Versioning

iConnect uses URL path versioning. The major version is embedded in every request URL.

```
https://api.iconnect.intranet/{version}/{resource}
```

**Examples:**
- `/v1/announcements`
- `/v1/attendance/check-in`
- `/v2/announcements` (hypothetical future version)

### 10.2 Breaking vs. Non-Breaking Changes

| Change Type | Classification |
|-------------|----------------|
| Adding an optional request field | Non-breaking — deployed in current version |
| Adding a response field | Non-breaking — callers must tolerate unknown fields |
| Adding a new endpoint | Non-breaking — deployed in current version |
| Removing or renaming a request field | Breaking — requires major version bump |
| Removing a response field | Breaking — requires major version bump |
| Removing an enum value | Breaking — requires major version bump |
| Adding an enum value | Non-breaking |
| Changing an HTTP status code | Breaking — requires major version bump |
| Changing authentication scheme | Breaking — requires version bump + migration window |

### 10.3 Deprecation Process

1. Announce deprecated endpoint in release notes. Include the sunset date (minimum 6 months from announcement).
2. Deprecated endpoints return `Deprecation: true` and `Sunset: <RFC 1123 date>` response headers.
3. After sunset, the endpoint returns 410 Gone with an error body referencing the replacement endpoint.
4. Monitoring tracks request volume on deprecated endpoints to validate safe removal before sunset.

### 10.4 Standard Response Headers

```
X-API-Version: 1.0
X-Request-ID: <uuid-v4>
X-RateLimit-Limit: 600
X-RateLimit-Remaining: 592
X-RateLimit-Reset: 1739355600 (Unix epoch)
Deprecation: true (deprecated endpoints only)
Sunset: Thu, 01 Jan 2027 00:00:00 GMT (deprecated endpoints only)
```

---

## Appendices

### Appendix A — Lifecycle Status Reference

| Entity | Valid Status Values |
|--------|---------------------|
| attendance_session | open, closed |
| announcement | draft, scheduled, active, archived, deleted |
| kb_article | draft, published, archived |
| blog_post | draft, pending_review, published, archived, deleted |
| survey | draft, published, closed, archived |
| poll | draft, active, closed |
| news_article | active, archived |
| moderation_flag | pending, approved, hidden, deleted |

### Appendix B — Scope to Role Mapping

Defined in iPersonnel and reproduced here for reference only. iConnect enforces scopes, not roles.

| iPersonnel Role | Scopes Granted |
|-----------------|----------------|
| IC.Employee | ic.attendance.write, ic.attendance.read, ic.announcements.read, ic.kb.read, ic.blogs.read, ic.blogs.write, ic.surveys.respond, ic.news.read, ic.notifications.read, ic.chat.use |
| IC.Manager | Same as IC.Employee (team-scoped resources resolved via iPersonnel org data) |
| IC.CommsEditor | All IC.Employee scopes plus ic.announcements.publish, ic.surveys.author |
| IC.Admin | All scopes plus ic.kb.article.manage, ic.admin |

### Appendix C — User Reference Object

When user data is returned in a response, iConnect fetches the following fields from iPersonnel at read time and includes them inline. iConnect does not cache user profile data.

```json
{
  "user_id": "uuid",
  "display_name": "Priya Sharma",
  "email": "priya.sharma@company.com",
  "department_name": "Engineering",
  "designation": "Senior Engineer"
}
```

---

**END OF DOCUMENT**
