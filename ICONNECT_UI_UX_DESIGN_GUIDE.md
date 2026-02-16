# iConnect UI/UX Design Consistency Guide

**Version:** 1.0  
**Date:** January 2025  
**Purpose:** Comprehensive design guide for building iConnect application with the same design consistency as iTimegov and iPersonnel

---

## Table of Contents

1. [Design System Foundation](#design-system-foundation)
2. [Color Palette](#color-palette)
3. [Typography](#typography)
4. [Spacing & Layout](#spacing--layout)
5. [Component Library](#component-library)
6. [Layout Patterns](#layout-patterns)
7. [Form Design](#form-design)
8. [Navigation](#navigation)
9. [Data Display](#data-display)
10. [Feedback & Messaging](#feedback--messaging)
11. [Responsive Design](#responsive-design)
12. [Code Standards](#code-standards)

---

## 1. Design System Foundation

### Shared Configuration

All iNEXUS applications use a **shared Tailwind preset** located at:

```
c:\iNEXUS\packages\config\tailwind.preset.js
```

### Core Technologies

- **Styling:** Tailwind CSS 3.x with custom preset
- **UI Components:** Shared library at `@inexus/packages/ui`
- **Icons:** Lucide React
- **Font:** Inter (Google Fonts)

---

## 2. Color Palette

### Primary Blue Palette

```javascript
primary: {
  50: '#eff6ff',   // Lightest - backgrounds, hover states
  100: '#dbeafe',  // Light backgrounds
  200: '#bfdbfe',  // Borders, disabled states
  300: '#93c5fd',  // Secondary elements
  400: '#60a5fa',  // Hover states
  500: '#3b82f6',  // Primary buttons, links
  600: '#2563eb',  // Active states, default primary
  700: '#1d4ed8',  // Dark primary
  800: '#1e40af',  // Darker accents
  900: '#1e3a8a',  // Darkest accents
  950: '#172554',  // Near black for text
}
```

### Semantic Colors

```javascript
// Success - Green
success: {
  50: '#f0fdf4',
  500: '#22c55e',
  600: '#16a34a',
  700: '#15803d'
}

// Warning - Yellow
warning: {
  50: '#fefce8',
  500: '#eab308',
  600: '#ca8a04'
}

// Danger/Error - Red
danger: {
  50: '#fef2f2',
  500: '#ef4444',
  600: '#dc2626',
  700: '#b91c1c'
}

// Gray Scale
gray: {
  50: '#f9fafb',   // Background
  100: '#f3f4f6',  // Light background
  200: '#e5e7eb',  // Borders
  300: '#d1d5db',  // Disabled
  400: '#9ca3af',  // Placeholders
  500: '#6b7280',  // Secondary text
  600: '#4b5563',  // Labels
  700: '#374151',  // Body text
  800: '#1f2937',  // Headings
  900: '#111827',  // Dark text
}
```

### Usage Guidelines

- **Primary Actions:** Use `primary-600` for buttons, `primary-700` for hover
- **Backgrounds:** Use `gray-50` or `blue-50` for page backgrounds
- **Text:** Use `gray-900` for headings, `gray-700` for body text
- **Borders:** Use `gray-200` for default borders, `primary-500` for focus states
- **Status Indicators:**
  - Success: `green-500`
  - Warning: `yellow-500`
  - Danger: `red-500`
  - Info: `blue-500`

---

## 3. Typography

### Font Family

```javascript
fontFamily: {
  sans: [
    "Inter",
    "system-ui",
    "-apple-system",
    "BlinkMacSystemFont",
    "Segoe UI",
    "Roboto",
    "Helvetica Neue",
    "Arial",
    "sans-serif",
  ];
}
```

### Font Sizes & Line Heights

```
text-xs    → 0.75rem (12px)  | Leading: 1rem
text-sm    → 0.875rem (14px) | Leading: 1.25rem
text-base  → 1rem (16px)     | Leading: 1.5rem
text-lg    → 1.125rem (18px) | Leading: 1.75rem
text-xl    → 1.25rem (20px)  | Leading: 1.75rem
text-2xl   → 1.5rem (24px)   | Leading: 2rem
text-3xl   → 1.875rem (30px) | Leading: 2.25rem
```

### Typography Hierarchy

```jsx
// Page Title
<h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

// Section Heading
<h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>

// Card Title
<h3 className="text-base font-semibold text-gray-900">Team Members</h3>

// Label
<label className="block text-sm font-medium text-gray-700 mb-1">Email</label>

// Body Text
<p className="text-sm text-gray-700">Regular content text</p>

// Helper Text
<p className="text-sm text-gray-500">Supporting information</p>

// Small Text
<span className="text-xs text-gray-500">Updated 2 hours ago</span>
```

### Font Weights

- **Light:** 300 - Rarely used
- **Regular:** 400 - Body text
- **Medium:** 500 - Labels, emphasis
- **Semibold:** 600 - Subheadings, card titles
- **Bold:** 700 - Page titles, important headings

---

## 4. Spacing & Layout

### Spacing Scale

```
0     → 0px
0.5   → 0.125rem (2px)
1     → 0.25rem (4px)
2     → 0.5rem (8px)
3     → 0.75rem (12px)
4     → 1rem (16px)    ← Most common
6     → 1.5rem (24px)  ← Card padding
8     → 2rem (32px)
12    → 3rem (48px)
16    → 4rem (64px)
```

### Common Patterns

```jsx
// Card Padding
className = "px-4 py-3"; // Compact cards
className = "p-6"; // Standard cards

// Section Spacing
className = "space-y-4"; // Between elements
className = "space-y-6"; // Between sections

// Page Container
className = "p-6"; // Page padding

// Grid Gap
className = "gap-4"; // Standard grid/flex gap
className = "gap-6"; // Larger sections
```

### Responsive Breakpoints

```javascript
sm: '640px',   // Small tablets
md: '768px',   // Tablets
lg: '1024px',  // Desktop
xl: '1280px',  // Large desktop
2xl: '1536px'  // Extra large
```

---

## 5. Component Library

### Available Components

All components are imported from `@inexus/packages/ui`:

```javascript
import { Button, Card, Input, Modal } from "@inexus/packages/ui";
```

### 5.1 Button Component

#### Variants

```jsx
// Primary (Default)
<Button variant="primary">Save Changes</Button>

// Outline
<Button variant="outline">Cancel</Button>

// Danger
<Button variant="danger">Delete</Button>

// Ghost
<Button variant="ghost">Skip</Button>

// Success
<Button variant="success">Approve</Button>
```

#### Sizes

```jsx
<Button size="sm">Small</Button>
<Button size="md">Medium (Default)</Button>
<Button size="lg">Large</Button>
```

#### States

```jsx
// Loading
<Button loading>Processing...</Button>

// Disabled
<Button disabled>Unavailable</Button>

// With Icon
<Button>
  <Plus className="w-4 h-4 mr-2" />
  Add New
</Button>
```

#### Implementation Example

```jsx
<div className="flex gap-2">
  <Button variant="primary" size="md" onClick={handleSave}>
    Save
  </Button>
  <Button variant="outline" onClick={handleCancel}>
    Cancel
  </Button>
</div>
```

### 5.2 Card Component

#### Basic Structure

```jsx
<Card title="User Profile" actions={<Button size="sm">Edit</Button>}>
  <CardContent>
    <p className="text-sm text-gray-700">Card content goes here</p>
  </CardContent>
</Card>
```

#### Card Variants

```jsx
// Standard Card
<Card title="Overview">
  <CardContent>...</CardContent>
</Card>

// Card without Title
<Card>
  <CardContent className="space-y-4">...</CardContent>
</Card>

// Card with Header Actions
<Card
  title="Team Members"
  actions={
    <Button size="sm" variant="primary">
      <Plus className="w-4 h-4 mr-1" />
      Add Member
    </Button>
  }
>
  <CardContent>...</CardContent>
</Card>
```

#### Styling Patterns

```javascript
// Card Classes:
- rounded-xl           // Rounded corners
- shadow-sm           // Subtle shadow
- border border-gray-100  // Light border
- bg-white            // White background
- overflow-hidden     // Prevent content overflow
```

### 5.3 Input Component

#### Basic Input

```jsx
<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  required
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

#### Input States

```jsx
// With Error
<Input
  label="Password"
  type="password"
  error="Password must be at least 8 characters"
  value={password}
  onChange={handleChange}
/>

// With Helper Text
<Input
  label="Username"
  helperText="Choose a unique username"
  value={username}
  onChange={handleChange}
/>

// Required
<Input
  label="Full Name"
  required
  placeholder="John Doe"
/>

// Disabled
<Input
  label="User ID"
  value="USR001"
  disabled
/>
```

#### Input Styling

```javascript
// Default Input Classes:
- h-10                          // Height
- w-full                        // Full width
- rounded-md                    // Rounded corners
- border border-gray-300        // Border
- px-3 py-2                     // Padding
- focus:ring-2 focus:ring-blue-500  // Focus state
- transition-colors duration-200     // Smooth transitions
```

### 5.4 Modal Component

#### Basic Modal

```jsx
<Modal isOpen={isOpen} onClose={handleClose} title="Add New User" size="md">
  <div className="space-y-4">
    <Input label="Name" />
    <Input label="Email" type="email" />
  </div>
  <div className="flex justify-end gap-2 mt-6">
    <Button variant="outline" onClick={handleClose}>
      Cancel
    </Button>
    <Button variant="primary" onClick={handleSubmit}>
      Create
    </Button>
  </div>
</Modal>
```

#### Modal Sizes

```jsx
size="sm"   → max-w-sm (24rem)
size="md"   → max-w-md (28rem)  // Default
size="lg"   → max-w-lg (32rem)
size="xl"   → max-w-xl (36rem)
size="2xl"  → max-w-2xl (42rem)
size="4xl"  → max-w-[65vw]
```

#### Modal Patterns

```jsx
// Form Modal
<Modal isOpen={isOpen} onClose={handleClose} title="Edit Profile" size="lg">
  <form onSubmit={handleSubmit} className="space-y-4">
    <Input label="First Name" name="firstName" required />
    <Input label="Last Name" name="lastName" required />
    <Input label="Email" type="email" name="email" required />

    <div className="flex justify-end gap-2 pt-4">
      <Button type="button" variant="outline" onClick={handleClose}>
        Cancel
      </Button>
      <Button type="submit" variant="primary">
        Save Changes
      </Button>
    </div>
  </form>
</Modal>

// Confirmation Modal
<Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)}
       title="Confirm Delete" size="sm">
  <p className="text-sm text-gray-700 mb-4">
    Are you sure you want to delete this item? This action cannot be undone.
  </p>
  <div className="flex justify-end gap-2">
    <Button variant="outline" onClick={() => setShowConfirm(false)}>
      Cancel
    </Button>
    <Button variant="danger" onClick={handleDelete}>
      Delete
    </Button>
  </div>
</Modal>
```

### 5.5 Table Component (SharedTable)

#### Basic Usage

```jsx
<SharedTable
  data={users}
  columns={[
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    {
      header: "Status",
      accessor: "status",
      Cell: ({ value }) => (
        <Badge variant={value === "active" ? "success" : "default"}>
          {value}
        </Badge>
      ),
    },
  ]}
  loading={loading}
  onRowClick={(row) => navigate(`/user/${row.id}`)}
/>
```

### 5.6 Badge Component

#### Badge Variants

```jsx
<Badge variant="default">Default</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Inactive</Badge>
<Badge variant="info">New</Badge>
```

### 5.7 DatePicker Component

```jsx
<DatePicker
  label="Start Date"
  value={startDate}
  onChange={setStartDate}
  placeholder="Select date"
  required
/>
```

### 5.8 Select Component

```jsx
<Select
  label="Department"
  options={[
    { value: "engineering", label: "Engineering" },
    { value: "sales", label: "Sales" },
    { value: "marketing", label: "Marketing" },
  ]}
  value={department}
  onChange={setDepartment}
  required
/>
```

### 5.9 Toast Notifications

```jsx
import { useToast } from "@inexus/packages/ui";

const { toast } = useToast();

// Success
toast.success("Changes saved successfully");

// Error
toast.error("Failed to save changes");

// Warning
toast.warning("Please review the form");

// Info
toast.info("New update available");
```

### 5.10 SearchBar Component

```jsx
<SearchBar
  placeholder="Search users..."
  value={searchQuery}
  onChange={setSearchQuery}
  onClear={() => setSearchQuery("")}
/>
```

---

## 6. Layout Patterns

### 6.1 Page Structure

```jsx
function DashboardPage() {
  return (
    <div className="h-screen overflow-hidden bg-gray-50">
      {/* Page Container */}
      <div className="p-6">
        {/* Page Header */}
        <PageHeader
          title="Dashboard"
          description="Welcome back! Here's what's happening today."
          actions={
            <Button variant="primary">
              <Plus className="w-4 h-4 mr-2" />
              New Item
            </Button>
          }
        />

        {/* Page Content */}
        <div className="mt-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Users" value="1,234" />
            <StatCard title="Active Sessions" value="89" />
            <StatCard title="Revenue" value="$45,678" />
            <StatCard title="Growth" value="+12.5%" />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - 2/3 */}
            <div className="lg:col-span-2 space-y-6">
              <Card title="Recent Activity">
                <CardContent>...</CardContent>
              </Card>
            </div>

            {/* Right Column - 1/3 */}
            <div className="space-y-6">
              <Card title="Quick Actions">
                <CardContent>...</CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### 6.2 Sidebar Layout

```jsx
function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200",
          "transform transition-transform duration-300 lg:translate-x-0 lg:static",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="px-6 py-4 border-b border-gray-200">
            <img src="/logo.png" alt="Logo" className="h-8" />
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            <SidebarItem icon={Home} label="Dashboard" to="/dashboard" />
            <SidebarItem icon={Users} label="Users" to="/users" />
            <SidebarItem icon={Settings} label="Settings" to="/settings" />
          </nav>

          {/* User Profile */}
          <div className="px-6 py-4 border-t border-gray-200">
            <ProfileMenu />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-gray-50">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </Button>
        </header>

        {/* Page Content */}
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
```

### 6.3 Tab Navigation

```jsx
function TabsExample() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "activity", label: "Activity" },
    { id: "settings", label: "Settings" },
  ];

  return (
    <div>
      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "py-4 px-1 border-b-2 font-medium text-sm transition-colors",
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300",
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === "overview" && <OverviewTab />}
        {activeTab === "activity" && <ActivityTab />}
        {activeTab === "settings" && <SettingsTab />}
      </div>
    </div>
  );
}
```

---

## 7. Form Design

### 7.1 Form Layout

```jsx
function UserForm() {
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Single Column */}
      <Input label="Email Address" type="email" name="email" required />

      {/* Two Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="First Name" name="firstName" required />
        <Input label="Last Name" name="lastName" required />
      </div>

      {/* Select */}
      <Select
        label="Department"
        options={departments}
        name="department"
        required
      />

      {/* Date Picker */}
      <DatePicker label="Start Date" name="startDate" required />

      {/* Textarea */}
      <Textarea
        label="Bio"
        name="bio"
        rows={4}
        helperText="Tell us about yourself"
      />

      {/* Checkbox */}
      <Checkbox label="Send welcome email" name="sendEmail" />

      {/* Form Actions */}
      <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Save Changes
        </Button>
      </div>
    </form>
  );
}
```

### 7.2 Form Validation Patterns

```jsx
function FormWithValidation() {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password || formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Submit form
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Email"
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        error={errors.email}
        required
      />
      <Input
        label="Password"
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        error={errors.password}
        required
      />
      <Button type="submit">Submit</Button>
    </form>
  );
}
```

---

## 8. Navigation

### 8.1 Sidebar Navigation Item

```jsx
function SidebarItem({ icon: Icon, label, to, badge }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-colors",
        isActive
          ? "bg-blue-50 text-blue-700"
          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900",
      )}
    >
      <Icon className="w-5 h-5 mr-3" />
      <span className="flex-1">{label}</span>
      {badge && (
        <Badge variant="danger" size="sm">
          {badge}
        </Badge>
      )}
    </Link>
  );
}
```

### 8.2 Breadcrumbs

```jsx
<Breadcrumb>
  <BreadcrumbItem href="/dashboard">Dashboard</BreadcrumbItem>
  <BreadcrumbItem href="/users">Users</BreadcrumbItem>
  <BreadcrumbItem>John Doe</BreadcrumbItem>
</Breadcrumb>
```

---

## 9. Data Display

### 9.1 Table with Actions

```jsx
function UsersTable() {
  const columns = [
    {
      header: "Name",
      accessor: "name",
      Cell: ({ row }) => (
        <div className="flex items-center">
          <Avatar src={row.avatar} name={row.name} size="sm" />
          <span className="ml-3 text-sm font-medium text-gray-900">
            {row.name}
          </span>
        </div>
      ),
    },
    {
      header: "Email",
      accessor: "email",
      Cell: ({ value }) => (
        <span className="text-sm text-gray-700">{value}</span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      Cell: ({ value }) => (
        <Badge variant={value === "active" ? "success" : "default"}>
          {value}
        </Badge>
      ),
    },
    {
      header: "Actions",
      accessor: "id",
      Cell: ({ row }) => (
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => handleEdit(row)}>
            Edit
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => handleDelete(row.id)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <Card title="Users" actions={<Button>Add User</Button>}>
      <SharedTable
        data={users}
        columns={columns}
        loading={loading}
        onRowClick={(row) => navigate(`/users/${row.id}`)}
      />
    </Card>
  );
}
```

### 9.2 Stats Cards

```jsx
function StatCard({ title, value, change, icon: Icon }) {
  const isPositive = change >= 0;

  return (
    <Card>
      <CardContent className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
          {change !== undefined && (
            <p
              className={cn(
                "text-sm font-medium mt-2",
                isPositive ? "text-green-600" : "text-red-600",
              )}
            >
              {isPositive ? "+" : ""}
              {change}%
            </p>
          )}
        </div>
        {Icon && (
          <div className="bg-blue-50 p-3 rounded-lg">
            <Icon className="w-6 h-6 text-blue-600" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

### 9.3 Empty States

```jsx
function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-12">
      {Icon && (
        <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
          <Icon className="w-6 h-6 text-gray-400" />
        </div>
      )}
      <h3 className="mt-4 text-sm font-semibold text-gray-900">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-gray-500">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

// Usage
<Card>
  <EmptyState
    icon={Users}
    title="No team members"
    description="Get started by adding your first team member."
    action={
      <Button variant="primary">
        <Plus className="w-4 h-4 mr-2" />
        Add Team Member
      </Button>
    }
  />
</Card>;
```

---

## 10. Feedback & Messaging

### 10.1 Toast Patterns

```jsx
// Success
toast.success("User created successfully");

// Error with details
toast.error("Failed to save changes. Please try again.");

// Warning
toast.warning("Your session will expire in 5 minutes");

// Info
toast.info("New version available. Refresh to update.");
```

### 10.2 Loading States

```jsx
// Button Loading
<Button loading>Saving...</Button>;

// Page Loading
{
  loading ? (
    <div className="flex items-center justify-center h-64">
      <Spinner size="lg" />
    </div>
  ) : (
    <Content />
  );
}

// Table Loading
<SharedTable data={data} loading={loading} />;
```

### 10.3 Confirmation Dialogs

```jsx
<ConfirmDialog
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  onConfirm={handleDelete}
  title="Delete User"
  message="Are you sure you want to delete this user? This action cannot be undone."
  confirmText="Delete"
  confirmVariant="danger"
/>
```

---

## 11. Responsive Design

### 11.1 Responsive Patterns

```jsx
// Responsive Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {items.map(item => <Card key={item.id}>{item.content}</Card>)}
</div>

// Responsive Stack
<div className="flex flex-col lg:flex-row gap-4">
  <div className="lg:w-2/3">Main Content</div>
  <div className="lg:w-1/3">Sidebar</div>
</div>

// Responsive Text
<h1 className="text-xl md:text-2xl lg:text-3xl font-bold">
  Responsive Heading
</h1>

// Hide/Show by Breakpoint
<div className="hidden lg:block">Desktop Only</div>
<div className="lg:hidden">Mobile Only</div>
```

### 11.2 Mobile-First Approach

Always design mobile-first, then enhance for larger screens:

```jsx
// ❌ Don't do this
className="w-full lg:w-1/2"

// ✅ Do this
className="w-full lg:w-1/2"  // Same, but think mobile-first

// ✅ Better example
<div className="p-4 md:p-6 lg:p-8">
  {/* Padding scales up with screen size */}
</div>
```

---

## 12. Code Standards

### 12.1 Component Structure

```jsx
// Standard Component Template
import React, { useState, useEffect } from "react";
import { Button, Card, Input } from "@inexus/packages/ui";
import { Plus } from "lucide-react";

function ComponentName() {
  // 1. State declarations
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // 2. Effects
  useEffect(() => {
    loadData();
  }, []);

  // 3. Event handlers
  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await api.create(formData);
      toast.success("Created successfully");
      loadData();
    } catch (error) {
      toast.error("Failed to create");
    } finally {
      setLoading(false);
    }
  };

  // 4. Helper functions
  const loadData = async () => {
    // ...
  };

  // 5. Render
  return <div className="space-y-6">{/* Component JSX */}</div>;
}

export default ComponentName;
```

### 12.2 Naming Conventions

```javascript
// Components: PascalCase
UserDashboard.jsx;
ProfileSettings.jsx;

// Functions: camelCase
const handleSubmit = () => {};
const loadUserData = async () => {};

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = "https://api.example.com";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

// CSS Classes: kebab-case (Tailwind)
className = "user-card-container";
```

### 12.3 Import Order

```javascript
// 1. React and external libraries
import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

// 2. Internal packages
import { Button, Card, Input } from "@inexus/packages/ui";
import { useAuth } from "@inexus/auth";
import { api } from "@inexus/api";

// 3. Icons
import { Plus, Edit, Trash } from "lucide-react";

// 4. Local components
import UserForm from "./UserForm";
import UserList from "./UserList";

// 5. Utilities and helpers
import { formatDate, validateEmail } from "../utils";

// 6. Styles (if any)
import "./styles.css";
```

### 12.4 API Integration Pattern

```jsx
function ResourceManager() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  // Fetch data
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.resource.getAll();
      setData(response.data);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  // Create
  const handleCreate = async (formData) => {
    try {
      await api.resource.create(formData);
      toast.success('Created successfully');
      fetchData();
    } catch (err) {
      toast.error('Failed to create');
    }
  };

  // Update
  const handleUpdate = async (id, formData) => {
    try {
      await api.resource.update(id, formData);
      toast.success('Updated successfully');
      fetchData();
    } catch (err) {
      toast.error('Failed to update');
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure?')) return;

    try {
      await api.resource.delete(id);
      toast.success('Deleted successfully');
      fetchData();
    } catch (err) {
      toast.error('Failed to delete');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    // Component JSX
  );
}
```

### 12.5 Error Handling

```jsx
// Error Boundary
<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>;

// Try-Catch in Async Functions
try {
  const result = await api.call();
  // Handle success
} catch (error) {
  console.error("Error:", error);
  toast.error(error.message || "An error occurred");
}

// Display Error State
{
  error && (
    <div className="rounded-md bg-red-50 p-4">
      <p className="text-sm text-red-700">{error}</p>
    </div>
  );
}
```

---

## 13. Animation & Transitions

### 13.1 Predefined Animations

```javascript
// Available in Tailwind preset
animate: {
  'fadeIn': 'fadeIn 0.15s ease-in',
  'zoomIn95': 'zoomIn95 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
  'slideIn': 'slideIn 0.2s ease-out',
  'slideOut': 'slideOut 0.15s ease-in'
}
```

### 13.2 Usage Examples

```jsx
// Fade In
<div className="animate-fadeIn">...</div>

// Zoom In (for modals, dropdowns)
<div className="animate-zoomIn95">...</div>

// Slide In (for drawers, sidebars)
<div className="animate-slideIn">...</div>

// Transition Utilities
<button className="transition-colors duration-200 hover:bg-blue-600">
  Hover Me
</button>

<div className="transition-all duration-300 hover:scale-105">
  Scale on Hover
</div>
```

### 13.3 Standard Durations

```
duration-150  → 150ms  // Fast (button hover, color changes)
duration-200  → 200ms  // Medium (most transitions)
duration-300  → 300ms  // Slow (layout changes, sidebar)
```

---

## 14. Accessibility Best Practices

### 14.1 Keyboard Navigation

```jsx
// Ensure interactive elements are keyboard accessible
<button
  onClick={handleClick}
  onKeyPress={(e) => e.key === 'Enter' && handleClick()}
  tabIndex={0}
>
  Click Me
</button>

// Skip to main content
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

### 14.2 ARIA Labels

```jsx
// Button with icon only
<button aria-label="Close modal" onClick={onClose}>
  <X className="w-5 h-5" />
</button>

// Form input
<Input
  label="Email"
  aria-required="true"
  aria-invalid={!!error}
  aria-describedby="email-error"
/>

// Modal
<Modal
  isOpen={isOpen}
  role="dialog"
  aria-modal="true"
  aria-labelledby="modal-title"
>
  <h2 id="modal-title">Modal Title</h2>
</Modal>
```

### 14.3 Color Contrast

Ensure text meets WCAG AA standards:

- Normal text: 4.5:1 contrast ratio
- Large text: 3:1 contrast ratio

```jsx
// Good contrast
<p className="text-gray-900">High contrast text</p>
<p className="text-gray-700">Medium contrast</p>

// Avoid
<p className="text-gray-400">Low contrast (use for disabled only)</p>
```

---

## 15. iConnect-Specific Guidelines

### 15.1 Module Structure

Organize iConnect following the same pattern as iTimegov and iPersonnel:

```
apps/iconnect/
├── src/
│   ├── components/
│   │   ├── layout/           # Layout components
│   │   └── [feature]/        # Feature-specific components
│   ├── pages/
│   │   ├── Dashboard/
│   │   ├── [Module]/
│   │   └── Auth/
│   ├── context/              # React context providers
│   ├── store/                # State management
│   ├── utils/                # Helper functions
│   └── api/                  # API integration
```

### 15.2 Shared Resources

Always use shared packages:

```javascript
// UI Components
import { Button, Card, Input } from "@inexus/packages/ui";

// API Client
import { api } from "@inexus/api";

// Authentication
import { useAuth } from "@inexus/auth";

// Permissions
import { usePermissions } from "@inexus/hooks";
```

### 15.3 Color Theming

While maintaining the blue primary, you can customize secondary elements:

```javascript
// iConnect-specific accent (if needed)
const iConnectAccent = {
  primary: "#2563eb", // Keep consistent
  secondary: "#10b981", // Custom green for iConnect features
  tertiary: "#8b5cf6", // Custom purple for special states
};
```

---

## 16. Performance Best Practices

### 16.1 Code Splitting

```jsx
// Lazy load routes
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Users = lazy(() => import("./pages/Users"));

<Suspense fallback={<Spinner />}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/users" element={<Users />} />
  </Routes>
</Suspense>;
```

### 16.2 Memoization

```jsx
// Memoize expensive calculations
const expensiveValue = useMemo(() => {
  return data.reduce((acc, item) => acc + item.value, 0);
}, [data]);

// Memoize callbacks
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);

// Memoize components
const MemoizedComponent = React.memo(ExpensiveComponent);
```

### 16.3 List Optimization

```jsx
// Always use keys in lists
{
  items.map((item) => <Card key={item.id}>{item.content}</Card>);
}

// Virtualize long lists (use react-window or similar)
import { FixedSizeList } from "react-window";

<FixedSizeList height={600} itemCount={items.length} itemSize={50}>
  {({ index, style }) => <div style={style}>{items[index].name}</div>}
</FixedSizeList>;
```

---

## 17. Testing Standards

### 17.1 Component Testing

```jsx
import { render, screen, fireEvent } from "@testing-library/react";
import UserForm from "./UserForm";

describe("UserForm", () => {
  it("renders form fields", () => {
    render(<UserForm />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("validates required fields", async () => {
    render(<UserForm />);
    fireEvent.click(screen.getByText("Submit"));
    expect(await screen.findByText("Email is required")).toBeInTheDocument();
  });

  it("submits form with valid data", async () => {
    const onSubmit = jest.fn();
    render(<UserForm onSubmit={onSubmit} />);

    fireEvent.change(screen.getByLabelText("Email"), {
      target: { value: "test@example.com" },
    });
    fireEvent.click(screen.getByText("Submit"));

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        email: "test@example.com",
      });
    });
  });
});
```

---

## 18. Documentation Standards

### 18.1 Component Documentation

```jsx
/**
 * UserCard Component
 *
 * Displays user information in a card format with actions
 *
 * @component
 * @example
 * <UserCard
 *   user={{ name: 'John Doe', email: 'john@example.com' }}
 *   onEdit={handleEdit}
 *   onDelete={handleDelete}
 * />
 *
 * @param {Object} user - User object
 * @param {string} user.name - User's full name
 * @param {string} user.email - User's email address
 * @param {Function} onEdit - Edit callback
 * @param {Function} onDelete - Delete callback
 */
function UserCard({ user, onEdit, onDelete }) {
  // Implementation
}
```

### 18.2 README Template

```markdown
# [Component/Module Name]

## Overview

Brief description of what this component/module does.

## Usage

\`\`\`jsx
import { ComponentName } from './components';

<ComponentName prop1="value" prop2={handleCallback} />
\`\`\`

## Props

| Prop  | Type     | Default | Description          |
| ----- | -------- | ------- | -------------------- |
| prop1 | string   | -       | Description of prop1 |
| prop2 | function | -       | Callback function    |

## Examples

[Detailed usage examples]

## API Integration

[If applicable, document API endpoints used]
```

---

## 19. Deployment Checklist

Before deploying iConnect:

### 19.1 Code Quality

- [ ] All linting errors resolved
- [ ] All console.log statements removed
- [ ] ESLint configured and passing
- [ ] Prettier configured for consistent formatting

### 19.2 Performance

- [ ] Code splitting implemented for routes
- [ ] Images optimized (WebP format preferred)
- [ ] Lazy loading for heavy components
- [ ] API calls optimized (no redundant requests)

### 19.3 Accessibility

- [ ] All interactive elements keyboard accessible
- [ ] ARIA labels on icon-only buttons
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader tested

### 19.4 Responsiveness

- [ ] Tested on mobile (375px)
- [ ] Tested on tablet (768px)
- [ ] Tested on desktop (1440px)
- [ ] No horizontal scroll on any breakpoint

### 19.5 Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

---

## 20. Quick Reference

### Common Class Combinations

```jsx
// Page Container
className = "p-6 bg-gray-50 min-h-screen";

// Card
className = "bg-white rounded-xl shadow-sm border border-gray-100 p-6";

// Primary Button
className =
  "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200";

// Input
className =
  "w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500";

// Section Heading
className = "text-xl font-semibold text-gray-900 mb-4";

// Helper Text
className = "text-sm text-gray-500 mt-1";

// Error Text
className = "text-sm text-red-600 mt-1";

// Success Badge
className =
  "px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700";

// Divider
className = "border-t border-gray-200 my-4";

// Centered Container
className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8";
```

### Icon Sizes

```jsx
className = "w-4 h-4"; // Small (buttons, inline)
className = "w-5 h-5"; // Medium (sidebar, nav)
className = "w-6 h-6"; // Large (headers, cards)
className = "w-8 h-8"; // XL (empty states, features)
```

---

## Conclusion

This design guide ensures **visual and functional consistency** across iTimegov, iPersonnel, and iConnect. By following these patterns:

✅ **Consistent UI** - Same look and feel across all apps  
✅ **Reusable Components** - Shared component library  
✅ **Maintainable Code** - Standard patterns and conventions  
✅ **Accessible** - WCAG AA compliant  
✅ **Responsive** - Mobile-first design  
✅ **Performant** - Optimized for speed

### Next Steps for iConnect

1. **Initialize Project Structure** using the same setup as iTimegov
2. **Import Shared Packages** (`@inexus/ui`, `@inexus/api`, `@inexus/auth`)
3. **Follow Layout Patterns** from Section 6
4. **Use Component Library** documented in Section 5
5. **Implement** features based on iConnect FRD requirements
6. **Test** across devices and browsers
7. **Deploy** following the checklist in Section 19

---

**Document Version:** 1.0  
**Last Updated:** January 2025  
**Maintained By:** Development Team  
**Contact:** dev@inexus.com
