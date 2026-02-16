# iConnect (IC) — Functional Requirements Document
**Phase 1 — MVP**

- **Document Version:** 1.0 — FINAL
- **Architecture:** FastAPI + PostgreSQL
- **Status:** Governance Frozen
- **Date:** February 2026
- **Prepared For:** iConnect Engineering & Product Teams
- **Auth Model:** Cognito JWT | Fail-Closed | Deny-Wins

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Module 1 — Platform & Security](#2-module-1--platform--security)
3. [Module 2 — Dashboard](#3-module-2--dashboard)
4. [Module 3 — Check-In / Check-Out](#4-module-3--check-in--check-out)
5. [Module 4 — Announcements](#5-module-4--announcements)
6. [Module 5 — Knowledge Base](#6-module-5--knowledge-base)
7. [Module 6 — Blogs](#7-module-6--blogs)
8. [Module 7 — Surveys](#8-module-7--surveys)
9. [Module 8 — Polls](#9-module-8--polls)
10. [Module 9 — External News Feed](#10-module-9--external-news-feed)
11. [Module 10 — Global Search](#11-module-10--global-search)
12. [Module 11 — Notifications](#12-module-11--notifications)
13. [Module 12 — Profile & App Links](#13-module-12--profile--app-links)
14. [Module 13 — Admin Center](#14-module-13--admin-center)
15. [Integration & Event Contracts](#15-integration--event-contracts)
16. [Non-Functional Requirements](#16-non-functional-requirements)
17. [Glossary](#17-glossary)

---

## 1. Introduction

### 1.1 Purpose

This Functional Requirements Document (FRD) defines the complete set of functional requirements for iConnect Phase 1 (MVP). It serves as the authoritative reference for product, engineering, QA, and security teams during development, review, and acceptance testing.

iConnect is the enterprise intranet and engagement platform — the primary daily touchpoint for all employees. It consolidates communication, productivity tools, knowledge management, and attendance into a unified, secure experience.

### 1.2 Scope

Phase 1 (MVP) covers the following modules:

- Module 1 — Platform & Security (mandatory foundation)
- Module 2 — Dashboard
- Module 3 — Check-In / Check-Out
- Module 4 — Announcements
- Module 5 — Knowledge Base
- Module 6 — Blogs
- Module 7 — Surveys
- Module 8 — Polls
- Module 9 — External News Feed
- Module 10 — Global Search
- Module 11 — Notifications
- Module 12 — Profile & App Links
- Module 13 — Admin Center

### 1.3 Governance Constraints (Frozen)

**GOVERNANCE RULE — FROZEN**

All roles and permission scopes for iConnect are defined and managed ONLY in iPersonnel. iConnect does NOT define roles. iConnect does NOT define scopes. iConnect ONLY enforces authorization using JWT claims received from Cognito. Any deviation from this rule requires explicit written approval from the Architecture Review Board.

The following security properties are non-negotiable for all iConnect endpoints and operations:

- **Fail-Closed:** If policy evaluation fails for any reason, default behavior is DENY.
- **Deny-Wins:** If any policy denies an action, access is blocked even if another policy grants it.
- **JWT-Only Enforcement:** Authorization is enforced solely from scope claims in the validated Cognito JWT.
- **No Exceptions:** These rules have no exceptions in Phase 1 or any subsequent phase.

### 1.4 Architecture Stack

| Component | Technology |
|-----------|------------|
| API Framework | FastAPI (Python) |
| Primary Datastore | PostgreSQL |
| Authentication Provider | Amazon Cognito |
| Token Format | JWT (RS256) |
| Event Publishing | HTTP / Async Job / Message Bus |
| Audit Logging | PostgreSQL — all write operations |

### 1.5 Requirement Notation

Requirements use the MoSCoW priority scale:

| Priority | Meaning |
|----------|---------|
| MUST | Non-negotiable for Phase 1 MVP. Blocking requirement. |
| SHOULD | High-value; implement unless blocked by time/resource constraints. |
| COULD | Nice-to-have; included if capacity permits. |

---

## 2. Module 1 — Platform & Security

The Platform & Security module is the mandatory foundation upon which all other iConnect modules operate. No module may bypass its controls.

### 2.1 Authentication

iConnect reuses the Cognito user pool provisioned and managed by iPersonnel. There is no separate user store in iConnect.

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SEC001 | The system SHALL validate every inbound API request against the Cognito JWT. Requests without a valid token MUST be rejected with HTTP 401 Unauthorized. | MUST | Gov Rule |
| SEC002 | JWT validation SHALL verify the token signature using the Cognito JWKS endpoint, confirm the token has not expired, and confirm the audience and issuer claims. | MUST | Gov Rule |
| SEC003 | The system SHALL reject tokens signed with any algorithm other than RS256. | MUST | Gov Rule |
| SEC004 | The system SHALL NOT cache or persist user credentials. Only the validated JWT payload is held in request scope. | MUST | Gov Rule |
| SEC005 | FastAPI middleware SHALL intercept all requests and perform JWT validation before routing to any handler. | MUST | Gov Rule |

### 2.2 Authorization

Authorization is scope-based. Scopes are embedded in the JWT by iPersonnel at login time. iConnect reads and enforces these scopes only — it never writes, modifies, or augments them.

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SEC006 | The system SHALL enforce authorization using only the scope claims present in the validated JWT. | MUST | Gov Rule |
| SEC007 | The system SHALL implement Deny-Wins logic: if any applicable policy produces a DENY result, access is blocked regardless of other policies. | MUST | Gov Rule |
| SEC008 | The system SHALL implement Fail-Closed behavior: if the authorization policy engine raises an exception or returns an indeterminate result, the system MUST default to DENY. | MUST | Gov Rule |
| SEC009 | The system SHALL support scope-based resource filtering: resources scoped to 'team' are restricted to the requesting user's team; resources scoped to 'dept' are restricted to the requesting user's department. | MUST | iPersonnel Spec |
| SEC010 | The system SHALL NOT define, store, or manage role definitions. Role definitions exist solely in iPersonnel. | MUST | Gov Rule |

### 2.3 Roles Reference (Read-Only)

The following roles are defined in iPersonnel and enforced in iConnect. This table is informational only — these values are never modified by iConnect.

| Role | iConnect Capabilities |
|------|----------------------|
| IC.Employee | Default role. View dashboard, read all published content, check in/out, respond to surveys and polls, view own profile. |
| IC.Manager | All IC.Employee capabilities plus team-level visibility on dashboard, moderation assist for team channels. |
| IC.CommsEditor | Create and publish announcements and blog posts; promote blog posts to homepage. |
| IC.Admin | Full configuration access; global content moderation; manage all Admin Center features; permanently delete content. |

### 2.4 Infrastructure & REST API

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| INF001 | All iConnect features SHALL be exposed via REST APIs implemented in FastAPI. | MUST | Architecture |
| INF002 | PostgreSQL SHALL be used as the primary datastore for all iConnect-owned data. | MUST | Architecture |
| INF003 | The system SHALL emit domain events for cross-system integration. Phase 1 events: AttendanceRecorded, AnnouncementPublished, AcknowledgmentReceived. | MUST | Architecture |
| INF004 | All API responses SHALL use JSON format with consistent error envelopes: { error: { code, message, request_id } }. | MUST | Architecture |
| INF005 | The API SHALL return appropriate HTTP status codes: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 500 Internal Server Error. | MUST | Architecture |

### 2.5 Audit Logging

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| AUD001 | The system SHALL produce an immutable audit log entry for every write operation (create, update, delete, publish, archive, acknowledge). | MUST | Compliance |
| AUD002 | Each audit log entry SHALL include: timestamp (UTC), user_id, action, resource_type, resource_id, IP address, and outcome (success/failure). | MUST | Compliance |
| AUD003 | Audit logs SHALL be stored in PostgreSQL and SHALL NOT be editable by any user or role, including IC.Admin. | MUST | Compliance |
| AUD004 | Audit logs SHALL be retained for a minimum of 7 years. | MUST | Compliance |
| AUD005 | The system SHALL log authorization failures (denied requests) in addition to successful write operations. | MUST | Compliance |

### 2.6 Performance Targets

| Operation | Target SLA |
|-----------|------------|
| Dashboard load (all widgets) | < 2 seconds (p95) |
| API endpoint response (non-search) | < 500 ms (p95) |
| Check-In / Check-Out action | < 500 ms (p95) |
| Global search results | < 1 second (p95) |
| Notification delivery (in-app) | < 5 seconds from trigger event |

---

## 3. Module 2 — Dashboard

The Dashboard provides a personalized command center where employees begin and end their workday. It surfaces critical information at a glance and enables quick actions without deep navigation.

### 3.1 Unified Dashboard Layout

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| DSH001 | The dashboard SHALL use a widget-based layout where each widget is independently loaded and rendered. | MUST | Spec §2 |
| DSH002 | The dashboard SHALL load within 2 seconds (p95) even when all widgets are present. | MUST | Spec §2 |
| DSH003 | Widget content SHALL be permission-aware: widgets displaying data the user is not authorized to view SHALL be hidden, not shown in an error state. | MUST | Spec §2 |
| DSH004 | If an individual widget fails to load, the system SHALL display a per-widget error state without blocking the remainder of the dashboard. | MUST | Spec §2 |
| DSH005 | Widgets SHALL auto-refresh every 30–60 seconds, or immediately upon user-initiated refresh. | SHOULD | Spec §2 |
| DSH006 | Users SHALL be able to rearrange widget order and toggle widget visibility from dashboard settings. | SHOULD | Spec §2 |

### 3.2 Dashboard Widgets — Phase 1

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| DSH010 | Attendance Status Widget: SHALL display the user's current check-in state (Checked In / Checked Out) and the timestamp of the last action. | MUST | Spec §2 |
| DSH011 | Pending Approvals Widget: SHALL display the count of pending leave approvals from iPersonnel and pending timesheet approvals from iTimeGov, with direct navigation links to the respective approval queues. | MUST | Spec §2 |
| DSH012 | Leave Balance Widget: SHALL display the user's current leave balances (casual, sick, earned) sourced read-only from iPersonnel. | MUST | Spec §2 |
| DSH013 | Recent Announcements Widget: SHALL display the three most recent published announcements targeted at the current user, each as a card with title, author, and timestamp. | MUST | Spec §2 |
| DSH014 | All widget data reads from iPersonnel or iTimeGov SHALL be performed via read-only integration calls. iConnect SHALL NOT write to iPersonnel or iTimeGov master data. | MUST | Gov Rule |

### 3.3 Data Sources

The following integration contracts govern dashboard data:

| Data Item | Source System |
|-----------|---------------|
| Leave balances (casual, sick, earned) | iPersonnel — read-only API |
| Pending leave approval count | iPersonnel — read-only API |
| Pending timesheet approval count | iTimeGov — read-only API |
| Check-in / check-out status | iConnect own database |
| Announcements | iConnect own database |
| Team availability | iPersonnel — future phase |

---

## 4. Module 3 — Check-In / Check-Out

The Check-In/Check-Out module captures employee attendance with a single click. It records server-side timestamps, optionally captures geolocation, and emits events to iPersonnel's attendance ledger.

### 4.1 Core Actions

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ATT001 | The system SHALL provide a single prominent 'Check In' button when the user has not yet checked in for the current workday. | MUST | Spec §3 |
| ATT002 | The system SHALL provide a single prominent 'Check Out' button when the user has an active check-in session. | MUST | Spec §3 |
| ATT003 | Timestamps SHALL be captured server-side at the moment the API request is received. Client-supplied timestamps SHALL NOT be used. | MUST | Spec §3 |
| ATT004 | The system SHALL display the last check-in time and location immediately after a successful check-in action. | MUST | Spec §3 |
| ATT005 | The system SHALL respond to a check-in or check-out action within 500 ms (p95). | MUST | Spec §3 |

### 4.2 Geolocation

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ATT010 | The system SHOULD request browser geolocation permission before check-in. | SHOULD | Spec §3 |
| ATT011 | If geolocation permission is granted, the system SHALL record latitude, longitude, and a resolved approximate address with the attendance record. | SHOULD | Spec §3 |
| ATT012 | If geolocation permission is denied by the user, the system SHALL still allow check-in and SHALL record location as 'Not captured'. | MUST | Spec §3 |
| ATT013 | The system SHALL display the captured or missing location to the user for verification after check-in. | SHOULD | Spec §3 |

### 4.3 Validation Rules

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ATT020 | The system SHALL reject a check-in request if the user already has an active (un-closed) check-in session. Response: HTTP 409 with a friendly message showing the prior check-in time. | MUST | Spec §3 |
| ATT021 | The system SHALL reject a check-out request if the user has no active check-in session. Response: HTTP 409 with a friendly message. | MUST | Spec §3 |
| ATT022 | A user SHALL NOT be permitted to check in more than once per calendar day without manager approval (out of scope for Phase 1 — enforce hard block for MVP). | MUST | Spec §3 |

### 4.4 Event Emission

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ATT030 | Upon a successful check-in or check-out, the system SHALL emit an AttendanceRecorded event containing: user_id, event_type (check_in/check_out), timestamp, location (nullable), and session_id. | MUST | Spec §3 |
| ATT031 | The AttendanceRecorded event SHALL be consumed by iPersonnel to update the official attendance ledger. | MUST | Spec §3 |
| ATT032 | Event emission failure SHALL NOT block the user-facing check-in response. The event SHALL be queued for retry. | MUST | Spec §3 |

### 4.5 Error Handling & Resilience

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ATT040 | If a network failure occurs during check-in, the client SHALL display a user-friendly retry option. The system SHALL NOT silently lose the action. | MUST | Spec §3 |
| ATT041 | All check-in and check-out actions SHALL be recorded in the audit log regardless of event emission outcome. | MUST | AUD-001 |
| ATT042 | The system SHALL store a history of the last 14 days of check-in/check-out records, accessible as a read-only summary by the employee. | SHOULD | Spec §3 |

---

## 5. Module 4 — Announcements

The Announcements module is the corporate communications tool for publishing official updates, policy notices, and news to targeted employee audiences.

### 5.1 Content Creation

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ANN001 | Users with scope ic.announcements.publish SHALL be able to create a new announcement with a title and rich-text body. | MUST | Spec §4 |
| ANN002 | The rich-text editor SHALL support headings, bold, italic, ordered lists, unordered lists, and hyperlinks. | MUST | Spec §4 |
| ANN003 | The system SHALL support file attachments on announcements: images (JPG/PNG) and documents (PDF/DOCX), stored in object storage. | SHOULD | Spec §4 |
| ANN004 | Authors SHALL be able to preview an announcement before publishing. | MUST | Spec §4 |
| ANN005 | Authors SHALL be able to save an announcement as a Draft for later editing. | MUST | Spec §4 |
| ANN006 | Authors SHALL be able to schedule an announcement for future publication by specifying a date and time. | SHOULD | Spec §4 |

### 5.2 Audience Targeting

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ANN010 | Authors SHALL be able to target an announcement to: All Employees, a specific department, or a specific location. | MUST | Spec §4 |
| ANN011 | An announcement SHALL only be visible (on dashboard and in search) to users who are members of its target audience. | MUST | Spec §4 |
| ANN012 | Audience membership SHALL be resolved at publish time and re-evaluated on read based on current iPersonnel data. | MUST | Spec §4 |

### 5.3 Acknowledgment Tracking

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ANN020 | Authors SHALL be able to toggle a 'Require Acknowledgment' flag on an announcement. | SHOULD | Spec §4 |
| ANN021 | When acknowledgment is required, the system SHALL display an explicit 'I Acknowledge' button on the announcement view. | SHOULD | Spec §4 |
| ANN022 | The system SHALL record a view event (timestamp + user_id) when a user views an announcement for at least 3 seconds. | SHOULD | Spec §4 |
| ANN023 | The system SHALL emit an AcknowledgmentReceived event when a user submits an acknowledgment. | MUST | Spec §4 |
| ANN024 | Authors with ic.announcements.publish scope SHALL be able to view an acknowledgment tracking dashboard showing: total targeted users, total acknowledged, total viewed-only. | SHOULD | Spec §4 |
| ANN025 | The system SHALL send a reminder notification to users who have not acknowledged a required announcement after 3 days. | SHOULD | Spec §4 |

### 5.4 Announcement Lifecycle

**States:**

| State | Description |
|-------|-------------|
| Draft | Work in progress. Visible only to author. Not indexed for search. |
| Scheduled | Published date is in the future. A background job publishes at the specified time. |
| Active | Published and visible to targeted users. Indexed for search. Appears on dashboard. |
| Archived | Past expiry or manually archived. Read-only. Accessible via search but not on dashboard. |
| Deleted | Permanently removed. Only IC.Admin can perform this action. Requires confirmation + justification. |

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ANN030 | Active announcements SHALL be auto-archived 90 days after publication date (configurable by admin, range: 30 days – 5 years). | MUST | Spec §4 |
| ANN031 | Archived announcements SHALL be read-only. They SHALL remain accessible via Global Search. | MUST | Spec §4 |
| ANN032 | Only IC.Admin scope SHALL permit permanent deletion of an announcement. Deletion SHALL require a justification field and produce an audit log entry. | MUST | SEC-006 |
| ANN033 | The system SHALL emit an AnnouncementPublished event (immediately or at scheduled time) when an announcement transitions to Active state. | MUST | Spec §4 |
| ANN034 | Scheduled announcements SHALL be checked by a background job at minimum every 5 minutes and published when the scheduled time is reached. | SHOULD | Spec §4 |

---

## 6. Module 5 — Knowledge Base

The Knowledge Base (KB) is a centralized, searchable repository of policies, guides, and reference articles. It reduces support tickets by enabling self-service information access.

### 6.1 Article Management

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| KB-001 | Users with ic.kb.article.manage scope SHALL be able to create knowledge articles with a title, rich-text body, category, and tags. | MUST | Spec §5 |
| KB-002 | The rich-text editor SHALL support headings, bold, italic, lists, hyperlinks, inline images, and code blocks. | MUST | Spec §5 |
| KB-003 | Authors SHALL be able to attach files to a knowledge article (stored in object storage). | MUST | Spec §5 |
| KB-004 | Knowledge articles SHALL follow a Draft → Published workflow. Draft articles are private to the author. | MUST | Spec §5 |
| KB-005 | Each article SHALL have a configurable review date. The system SHALL notify the author when the review date is within 7 days. | SHOULD | Spec §5 |
| KB-006 | All employees with IC.Employee role SHALL be able to view all published knowledge articles. | MUST | Spec §5 |

### 6.2 Organization — Categories & Tags

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| KB-010 | The system SHALL support a two-level category hierarchy for knowledge articles (e.g., 'HR Policies' > 'Leave & Attendance'). | MUST | Spec §5 |
| KB-011 | Each article SHALL belong to exactly one category. | MUST | Spec §5 |
| KB-012 | Articles SHALL support multiple tags. Tags SHALL be used for cross-category discovery. | MUST | Spec §5 |
| KB-013 | The system SHALL provide a category browser interface allowing users to navigate articles by category. | MUST | Spec §5 |

### 6.3 Search Integration

Knowledge articles are indexed for Global Search. Refer to Module 10 (Global Search) for search requirements. KB-specific requirements:

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| KB-020 | Published knowledge articles SHALL be indexed for keyword search within 15 minutes of publication. | MUST | Spec §5 |
| KB-021 | Search results for knowledge articles SHALL respect permission scope: articles SHALL only be returned for users with appropriate access. | MUST | SEC-006 |
| KB-022 | Article title matches SHALL be weighted higher than body text matches in search ranking. | MUST | Spec §10 |

---

## 7. Module 6 — Blogs

The Blogs module is an internal publishing platform for sharing project updates, thought leadership, and knowledge articles. Phase 1 implements professional publishing without social engagement features (no likes or comments in MVP).

### 7.1 Post Creation

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| BLG001 | All employees with IC.Employee role SHALL be able to create blog posts with a title, rich-text body, and optional tags. | MUST | Spec §6 |
| BLG002 | The rich-text editor SHALL support headings, bold, italic, bullet lists, hyperlinks, and code blocks. | MUST | Spec §6 |
| BLG003 | Authors SHALL be able to attach a single cover image (banner) to a post. | SHOULD | Spec §6 |
| BLG004 | Authors SHALL be able to save posts as Draft (private) or Publish immediately. | MUST | Spec §6 |
| BLG005 | The system SHALL maintain an edit history for each post, recording who made changes and when. | SHOULD | Spec §6 |
| BLG006 | Authors SHALL be able to edit their own published posts. The post SHALL display an 'Edited [date]' label after any post-publish edit. | MUST | Spec §6 |

### 7.2 AI Writing Assistance

**AI FEATURE — Phase 1 Inclusion**

AI writing assistance is included in Phase 1 MVP. All AI actions must be logged for transparency and compliance.

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| BLG010 | The blog editor SHALL provide an 'Assist Me' button or side panel providing access to AI writing capabilities. | SHOULD | Spec §6 |
| BLG011 | The AI assistant SHALL support Draft Generation: user enters a topic or outline and the AI generates a full draft. | SHOULD | Spec §6 |
| BLG012 | The AI assistant SHALL support Rewriting: improve tone, clarity, or structure of selected text. | SHOULD | Spec §6 |
| BLG013 | The AI assistant SHALL support Summarization: condense long content into concise summaries. | SHOULD | Spec §6 |
| BLG014 | The AI assistant SHALL support Title & Tag Suggestions based on post content. | SHOULD | Spec §6 |
| BLG015 | All AI assistance actions SHALL be logged in the audit trail (user_id, action_type, timestamp). AI-generated content is not automatically published. | MUST | Spec §6 |

### 7.3 Discovery & Navigation

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| BLG020 | The system SHALL provide a blog homepage feed displaying the latest published posts. | MUST | Spec §6 |
| BLG021 | Posts SHALL be filterable by tag. | MUST | Spec §6 |
| BLG022 | Published blog posts SHALL be indexed for keyword search. | MUST | Spec §6 |
| BLG023 | Users SHALL be able to view an author profile page listing all posts by that author. | SHOULD | Spec §6 |
| BLG024 | IC.CommsEditor scope SHALL permit featuring/promoting a post to the homepage top position. | SHOULD | Spec §6 |

### 7.4 Moderation

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| BLG030 | IC.Admin / IC.Manager scope SHALL permit archiving or unpublishing any post. | MUST | Spec §6 |
| BLG031 | The system SHOULD apply auto-moderation checks for restricted keywords at publish time. Flagged posts SHALL be routed to the moderation queue rather than blocked silently. | SHOULD | Spec §6 |
| BLG032 | If an approval workflow is configured by IC.Admin, publishing a blog post SHALL create a pending review item in the moderation queue. | COULD | Spec §6 |

---

## 8. Module 7 — Surveys

The Surveys module enables creation of multi-question surveys for engagement, feedback, and decision-making. It collects structured responses and provides aggregated views.

### 8.1 Survey Creation

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SRV001 | Users with ic.surveys.author scope SHALL be able to create surveys with a title, description, and one or more questions. | MUST | Spec §7 |
| SRV002 | The system SHALL support the following question types: Multiple choice (single select), Checkboxes (multi-select), Short text answer, Long text answer, Rating scale (1–5 / Likert), Yes/No. | MUST | Spec §7 |
| SRV003 | Each question SHALL be configurable as required or optional. Required questions must be answered before survey submission. | MUST | Spec §7 |
| SRV004 | Authors SHALL be able to add help text beneath each question. | SHOULD | Spec §7 |
| SRV005 | Authors SHALL be able to target a survey to: All Employees, specific department, specific location, or specific users. | MUST | Spec §7 |
| SRV006 | Authors SHALL be able to toggle survey anonymity. When anonymous, no user identifiers SHALL be stored with response records. | MUST | Spec §7 |

### 8.2 Survey Lifecycle

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SRV010 | Surveys SHALL follow a Draft → Published → Closed → Archived lifecycle. | MUST | Spec §7 |
| SRV011 | A published survey SHALL appear as a card on the dashboard for targeted users. | MUST | Spec §7 |
| SRV012 | Authors SHALL be able to manually close a survey. Closed surveys SHALL no longer accept new responses, but results SHALL remain viewable. | MUST | Spec §7 |
| SRV013 | The system SHOULD support auto-close after a configurable number of days. | SHOULD | Spec §7 |
| SRV014 | Upon publication, the system SHALL emit a SurveyPublished event and send a notification to targeted users. | MUST | Spec §7 |

### 8.3 Response Collection

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SRV020 | Each targeted user SHALL be permitted to submit exactly one response to a survey. | MUST | Spec §7 |
| SRV021 | The system SHALL validate that all required questions are answered before accepting a submission. | MUST | Spec §7 |
| SRV022 | The system SHALL display a 'Thank you' confirmation message after successful submission. | MUST | Spec §7 |
| SRV023 | The system SHOULD allow users to edit their response within a configurable window after submission (default 24 hours). | SHOULD | Spec §7 |
| SRV024 | For long surveys, the system SHOULD allow users to save a draft response and resume later. | SHOULD | Spec §7 |

### 8.4 Results & Reporting

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SRV030 | Survey authors and IC.Admin SHALL be able to view aggregated results per question. | MUST | Spec §7 |
| SRV031 | Multiple-choice questions SHALL display results as a bar chart or pie chart with response percentages. | MUST | Spec §7 |
| SRV032 | Text response questions SHALL display a scrollable list of responses (anonymized if survey is anonymous). | MUST | Spec §7 |
| SRV033 | Rating scale questions SHALL display the average score and distribution. | MUST | Spec §7 |
| SRV034 | The system SHALL display the response count (submitted vs. targeted audience size) on the results page. | MUST | Spec §7 |
| SRV035 | Authors SHALL be able to export survey responses as a CSV file. | MUST | Spec §7 |
| SRV036 | Individual-level responses SHALL NOT be accessible to non-admin users when the survey is configured as anonymous. | MUST | Spec §7 |

---

## 9. Module 8 — Polls

The Polls module provides quick, single-question polls for fast decision-making or sentiment checks. It is simpler and faster than surveys.

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| POL001 | Users with ic.surveys.author scope SHALL be able to create a poll with a single question and 2–10 answer options. | MUST | Spec §8 |
| POL002 | Poll creators SHALL be able to configure a poll duration: 1 hour, 1 day, 1 week, or a custom end date/time. | MUST | Spec §8 |
| POL003 | Poll creators SHALL be able to target a poll to: All Employees, specific department, specific team, or custom audience. | MUST | Spec §8 |
| POL004 | Each targeted user SHALL be permitted to cast exactly one vote per poll. | MUST | Spec §8 |
| POL005 | Voting SHALL be achievable with a single click on the desired option. | MUST | Spec §8 |
| POL006 | The system SHALL display real-time vote counts and percentages as a horizontal bar chart after the user has voted. | MUST | Spec §8 |
| POL007 | Poll results (vote percentages and 'X people voted' count) SHALL remain visible after the poll closes. | MUST | Spec §8 |
| POL008 | Polls SHALL appear inline on the dashboard for targeted users. | MUST | Spec §8 |

---

## 10. Module 9 — External News Feed

The External News Feed aggregates curated articles from external sources and displays them as a read-only feed. No user-generated content is involved. iConnect stores article metadata only — no full article text.

### 10.1 Content Sources

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NEWS001 | The system SHALL fetch content from the following Phase 1 curated sources: TechCrunch AI, OpenAI Blog, The Pragmatic Engineer, InfoQ, VentureBeat AI. | MUST | Spec §9 |
| NEWS002 | IC.Admin SHALL be able to add, update, or remove content sources from the configured source list. | MUST | Spec §9 |
| NEWS003 | Content sources SHALL use official RSS feeds or News APIs only. Web scraping is NOT permitted. | MUST | Spec §9 |

### 10.2 Content Fetching & Storage

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NEWS010 | A background job SHALL poll configured feeds every 3–6 hours. | MUST | Spec §9 |
| NEWS011 | The system SHALL store the following article metadata in PostgreSQL: title, source name, summary, original URL, publication date, category/interest tag. | MUST | Spec §9 |
| NEWS012 | The system SHALL NOT store full article body text — only metadata and summaries. | MUST | Spec §9 |
| NEWS013 | Articles older than a configurable threshold (default: 30 days) SHALL be automatically archived and removed from the active feed. | SHOULD | Spec §9 |

### 10.3 Display

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NEWS020 | The news feed SHALL be displayed as a read-only section, grouped by source or category. | MUST | Spec §9 |
| NEWS021 | Each article card SHALL display: headline, source, publication date, and a summary (2–3 sentences). | MUST | Spec §9 |
| NEWS022 | Clicking an article SHALL open the original article URL in a new browser tab. | MUST | Spec §9 |
| NEWS023 | Users SHALL NOT be able to create, edit, or delete news articles. | MUST | Spec §9 |

---

## 11. Module 10 — Global Search

Global Search provides a single unified search bar across all iConnect content. It is read-only — search never modifies any data.

### 11.1 Search Scope

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SCH001 | The search index SHALL cover: published knowledge articles (title, body, tags), published announcements (title, body), and published blog posts (title, content, tags, author). | MUST | Spec §10 |
| SCH002 | Survey and poll titles and descriptions SHALL be indexed (but NOT response data). | MUST | Spec §10 |
| SCH003 | Search results SHALL be permission-aware: a result SHALL only be returned if the requesting user is authorized to view it. | MUST | SEC-006 |
| SCH004 | Search SHALL be keyword-only in Phase 1. No semantic or AI-powered search is required. | MUST | Spec §10 |

### 11.2 Search Experience

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| SCH010 | The system SHALL return search results within 1 second (p95). | MUST | Spec §10 |
| SCH011 | Results SHALL include a content-type filter: Article, Announcement, Blog Post, Survey/Poll. | SHOULD | Spec §10 |
| SCH012 | Each result SHALL include: title, content type badge, matched text snippet (first 2–3 sentences) with search term highlighted, author, and date. | MUST | Spec §10 |
| SCH013 | The system SHOULD provide autocomplete suggestions as the user types, based on popular past searches (minimum 3 characters to trigger). | SHOULD | Spec §10 |
| SCH014 | If a search returns zero results, the system SHALL display a 'No results found' message and suggest related content or alternative search terms. | MUST | Spec §10 |
| SCH015 | The search index SHALL update within 15 minutes of content publication or archival. | MUST | Spec §10 |

### 11.3 Ranking Algorithm

Search result ranking SHALL use the following weighted formula:

| Signal | Weight |
|--------|--------|
| Keyword match score (TF-IDF, title match premium) | 50% |
| Popularity score (view count, normalized) | 30% |
| Recency score (decay function, favors newer content) | 20% |

---

## 12. Module 11 — Notifications

The Notifications module delivers timely, relevant alerts to users through in-app and email channels. All notification behavior is event-driven.

### 12.1 Notification Channels

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NOT001 | The system SHALL support In-App Notifications: displayed via a bell icon in the application header, with an unread count badge. | MUST | Spec §11 |
| NOT002 | In-app notifications SHALL appear in a dropdown list (newest first) with: message text, source module icon, and timestamp. | MUST | Spec §11 |
| NOT003 | Users SHALL be able to mark individual notifications as read or mark all notifications as read. | MUST | Spec §11 |
| NOT004 | Clicking a notification SHALL navigate the user directly to the relevant content. | MUST | Spec §11 |
| NOT005 | The system SHALL support Email Notifications delivered via Amazon SES (via SNS + Lambda pipeline). | MUST | Spec §11 |
| NOT006 | Email notifications SHALL use branded templates and include an unsubscribe link that respects user preferences. | MUST | Spec §11 |

### 12.2 Notification Triggers

| Trigger Event | In-App | Email Default | Digest Option |
|---------------|--------|---------------|---------------|
| New announcement published to user's audience | Always | Immediate or Daily | Yes |
| New blog post in followed tag/author | Always | Weekly digest | Yes |
| New survey / poll published to user | Always | Immediate + 3-day reminder | No |
| Approval request assigned (leave/timesheet) | Always | Immediate | No |
| Password expiry / security alert | Always (high priority) | Always (cannot disable) | No |

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NOT010 | The system SHALL send an in-app notification within 5 seconds of the triggering event for all Always-in-app triggers. | MUST | Spec §11 |
| NOT011 | The system SHALL send a reminder notification to survey/poll recipients who have not responded within 3 days of publication. | MUST | Spec §11 |
| NOT012 | System Alert notifications (password expiry, security events) SHALL always be delivered via email and SHALL NOT be suppressible by user preference. | MUST | Spec §11 |

### 12.3 User Notification Preferences

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NOT020 | Users SHALL be able to configure email notification preference per notification category: Off, Immediate, Daily Digest. | MUST | Spec §11 |
| NOT021 | Users SHALL be able to set Quiet Hours (a daily time window) during which no email notifications are sent. Queued emails resume after quiet hours. | SHOULD | Spec §11 |
| NOT022 | In-app notifications SHALL always be delivered regardless of user email preferences. | MUST | Spec §11 |
| NOT023 | Notification preferences SHALL be persisted per user in PostgreSQL and applied to all subsequent notifications. | MUST | Spec §11 |

---

## 13. Module 12 — Profile & App Links

This module provides users with access to their profile information (read-only, sourced from iPersonnel), notification preferences, and SSO-based launchers for other iNexus applications.

### 13.1 User Profile

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| PRF001 | The system SHALL display user profile information sourced from iPersonnel: name, employee ID, department, location, manager, and job title. | MUST | Spec §12 |
| PRF002 | Profile information SHALL be read-only in iConnect. Users SHALL NOT be able to edit master profile fields in iConnect. | MUST | Gov Rule |
| PRF003 | The profile page SHALL provide a 'Request Profile Update' link or button that routes the user to the appropriate iPersonnel update mechanism. | SHOULD | Spec §12 |
| PRF004 | Users SHALL be able to set their timezone preference (auto-detected from browser but overridable). | MUST | Spec §12 |
| PRF005 | Users SHALL be able to configure all notification preferences from the profile page. | MUST | NOT-020 |

### 13.2 App Launcher (SSO Hub)

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| APP001 | The system SHALL provide an App Launcher section displaying visual tile cards for: iPersonnel and iTimeGov. | MUST | Spec §12 |
| APP002 | Clicking an app tile SHALL initiate a JWT token exchange (OAuth 2.0 token exchange pattern) and open the target application in a new browser tab/window, maintaining the iConnect session. | MUST | Spec §12 |
| APP003 | App tiles SHALL only be displayed for applications the user has access to (based on JWT scopes). | MUST | SEC-006 |
| APP004 | The system SHALL handle token expiry gracefully: if the user's token has expired when clicking a tile, the system SHALL prompt re-authentication before initiating the launch. | MUST | SEC-002 |

---

## 14. Module 13 — Admin Center

The Admin Center provides centralized governance and configuration for all iConnect features. Access is restricted to users with IC.Admin scope unless otherwise noted.

### 14.1 Content Management

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ADM001 | IC.Admin SHALL be able to view a content dashboard listing all announcements, blog posts, and knowledge articles with status indicators (draft, published, archived, flagged). | MUST | Spec §13 |
| ADM002 | IC.Admin SHALL be able to edit any content item, regardless of original author. | MUST | Spec §13 |
| ADM003 | IC.Admin SHALL be able to bulk-archive, bulk-tag, or bulk-export multiple content items. | MUST | Spec §13 |
| ADM004 | IC.Admin SHALL be able to change the owner/author of a content item (e.g., when an employee leaves). | SHOULD | Spec §13 |
| ADM005 | IC.Admin SHALL be able to permanently delete content. Deletion SHALL require a confirmation dialog and a mandatory justification field. A deletion event SHALL be written to the audit log. | MUST | AUD-001 |

### 14.2 Audience Targeting Management

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ADM010 | IC.Admin SHALL be able to define and manage audience segments used by announcements, surveys, and polls. | MUST | Spec §13 |
| ADM011 | The system SHALL provide predefined segments: All Employees, All Managers, All Admins. | MUST | Spec §13 |
| ADM012 | IC.Admin SHALL be able to create custom dynamic segments based on: department, location, job grade, or combinations thereof. | SHOULD | Spec §13 |
| ADM013 | The admin SHALL be able to preview the membership of a segment: display count and a sample list of matching users before saving. | SHOULD | Spec §13 |
| ADM014 | Audience data (departments, locations, org chart) SHALL be sourced read-only from iPersonnel. iConnect SHALL NOT manage org structure. | MUST | Gov Rule |

### 14.3 Audit Log Viewer

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| ADM020 | IC.Admin SHALL be able to access a read-only audit log viewer within the Admin Center. | MUST | Spec §13 |
| ADM021 | The audit log viewer SHALL support filtering by: date range, user, action type, and resource type. | MUST | Spec §13 |
| ADM022 | IC.Admin SHALL be able to export the audit log as CSV for external compliance reviews. | MUST | Spec §13 |
| ADM023 | The audit log viewer is read-only. No admin user SHALL be able to modify, delete, or suppress audit log entries. | MUST | AUD-003 |

---

## 15. Integration & Event Contracts

### 15.1 Events Emitted by iConnect

| Event | Payload Fields |
|-------|----------------|
| AttendanceRecorded | user_id, event_type (check_in \| check_out), timestamp (UTC), location (nullable), session_id |
| AnnouncementPublished | announcement_id, author_user_id, target_audience, timestamp, title |
| AcknowledgmentReceived | announcement_id, user_id, timestamp, action (viewed \| acknowledged) |
| SurveyPublished | survey_id, author_user_id, target_audience, timestamp |
| ResponseSubmitted | survey_id, response_id, user_id (null if anonymous), timestamp |

### 15.2 Events Consumed by iConnect

| Event | Source & Action |
|-------|-----------------|
| UserProvisioned | iPersonnel — sync new user data and apply default IC.Employee role |
| UserRoleChanged | iPersonnel — update cached role/scope claims for the affected user |
| LeaveApproved | iPersonnel — update team availability widget on dashboard |
| LeaveRejected | iPersonnel — update team availability widget on dashboard |

### 15.3 iPersonnel Read-Only Integrations

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| INT001 | iConnect SHALL integrate with iPersonnel to read user profile data (name, employee ID, department, location, manager, job grade). iConnect SHALL never write to these fields. | MUST | Gov Rule |
| INT002 | iConnect SHALL integrate with iPersonnel to read leave balances for the Dashboard Leave Balance Widget. This SHALL be a read-only call. | MUST | Gov Rule |
| INT003 | iConnect SHALL integrate with iPersonnel to read pending approval counts for the Dashboard Pending Approvals Widget. This SHALL be a read-only call. | MUST | Gov Rule |
| INT004 | iConnect SHALL integrate with iTimeGov to read pending timesheet approval counts for the Dashboard Pending Approvals Widget. This SHALL be a read-only call. | MUST | Gov Rule |
| INT005 | If any iPersonnel or iTimeGov read call fails, the affected widget SHALL show an error state. This SHALL NOT affect the availability of other iConnect features. | MUST | DSH-004 |

---

## 16. Non-Functional Requirements

### 16.1 Accessibility

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NF-001 | All user-facing pages SHALL comply with WCAG 2.1 Level AA accessibility standards. | MUST | Spec §UX |
| NF-002 | All interactive controls SHALL be operable via keyboard navigation alone. | MUST | Spec §UX |
| NF-003 | The application SHALL provide appropriate ARIA labels and roles for screen reader compatibility. | MUST | Spec §UX |
| NF-004 | Text and background color combinations SHALL maintain a contrast ratio of at least 4.5:1. | MUST | Spec §UX |

### 16.2 Mobile Responsiveness

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NF-010 | All iConnect features SHALL be accessible on mobile browsers (iOS Safari, Android Chrome) without loss of functionality. | MUST | Spec §UX |
| NF-011 | The Dashboard SHALL use a simplified single-column layout on screens narrower than 768px. | MUST | Spec §UX |
| NF-012 | The Check-In / Check-Out button SHALL be prominently sized and touch-optimized on mobile. | MUST | Spec §UX |

### 16.3 Error Handling & User Experience

| Req ID | Functional Requirement | Priority | Source |
|--------|------------------------|----------|--------|
| NF-020 | Error messages presented to users SHALL be written in plain language with actionable next steps. Technical error codes SHALL NOT be exposed to end users. | MUST | Spec §UX |
| NF-021 | Success actions SHALL produce a toast/banner notification that auto-dismisses after 3–5 seconds. | MUST | Spec §UX |
| NF-022 | Forms SHALL perform real-time validation and display field-level error messages as the user interacts. | MUST | Spec §UX |
| NF-023 | Long-running operations (file uploads, report generation) SHALL display a progress indicator. | SHOULD | Spec §UX |

### 16.4 Data Retention (Phase 1 Defaults)

| Content Type | Default Retention |
|--------------|-------------------|
| Announcements | Auto-archive after 90 days; configurable 30 days – 5 years |
| Blog Posts | Retained indefinitely |
| Survey Responses | 2 years, then anonymize or delete |
| Audit Logs | 7 years minimum (regulatory requirement) |
| Check-In Records | Retained indefinitely (official attendance ledger in iPersonnel) |
| News Articles | 30 days active; then archived/deleted from feed |

---

## 17. Glossary

| Term | Definition |
|------|------------|
| JWT | JSON Web Token — a signed, self-contained token used for authentication and authorization. |
| Cognito | Amazon Cognito — the AWS identity service used as the shared authentication provider across iNexus. |
| Fail-Closed | Security posture where any policy evaluation failure results in access DENIED. |
| Deny-Wins | Security posture where a single DENY from any applicable policy overrides all GRANTs. |
| Scope | A permission claim embedded in the JWT by iPersonnel defining what actions a user may perform. |
| iPersonnel | The master HR management system within iNexus. Owns all user, role, and attendance master data. |
| iTimeGov | The time and governance system within iNexus. Manages timesheets and time-based approvals. |
| SSO | Single Sign-On — the mechanism allowing seamless navigation between iNexus applications without re-authentication. |
| WCAG 2.1 AA | Web Content Accessibility Guidelines version 2.1, Level AA — the accessibility compliance standard. |
| MVP | Minimum Viable Product — the Phase 1 release scope. |
| FRD | Functional Requirements Document — this document. |

---

**END OF DOCUMENT**
