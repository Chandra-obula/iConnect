# iConnect Quick Start Guide

Quick reference for building iConnect with consistent design patterns.

---

## Essential Imports

```javascript
// UI Components
import {
  Button,
  Card,
  Input,
  Modal,
  Select,
  DatePicker,
  Badge,
  Avatar,
  Spinner,
  SearchBar,
  Checkbox,
  SharedTable,
  PageHeader,
} from "@inexus/packages/ui";

// API & Auth
import { api } from "@inexus/api";
import { useAuth } from "@inexus/auth";
import { usePermissions } from "@inexus/hooks";

// Icons
import { Plus, Edit, Trash, Search, X, Check } from "lucide-react";

// Routing
import { useNavigate, useParams, Link } from "react-router-dom";

// Toast
import { useToast } from "@inexus/packages/ui";
```

---

## Page Template

```jsx
import React, { useState, useEffect } from "react";
import { Button, Card, PageHeader, SharedTable } from "@inexus/packages/ui";
import { Plus } from "lucide-react";

function MyPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await api.myModule.getAll();
      setData(response.data);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title="Page Title"
        description="Page description"
        actions={
          <Button variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            New Item
          </Button>
        }
      />

      <Card title="Data Table">
        <SharedTable data={data} columns={columns} loading={loading} />
      </Card>
    </div>
  );
}

export default MyPage;
```

---

## Common Layouts

### Stats Grid

```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  <StatCard title="Total" value="1,234" change="+12%" />
  <StatCard title="Active" value="89" change="+5%" />
  <StatCard title="Pending" value="45" change="-3%" />
  <StatCard title="Completed" value="1,100" change="+15%" />
</div>
```

### Two-Column Layout

```jsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {/* Main Content - 2/3 */}
  <div className="lg:col-span-2 space-y-6">
    <Card>Main Content</Card>
  </div>

  {/* Sidebar - 1/3 */}
  <div className="space-y-6">
    <Card>Sidebar</Card>
  </div>
</div>
```

---

## Form Examples

### Basic Form

```jsx
<form onSubmit={handleSubmit} className="space-y-4">
  <Input
    label="Email"
    type="email"
    name="email"
    required
    error={errors.email}
  />

  <div className="grid grid-cols-2 gap-4">
    <Input label="First Name" name="firstName" required />
    <Input label="Last Name" name="lastName" required />
  </div>

  <Select label="Department" options={departments} name="department" required />

  <DatePicker label="Start Date" name="startDate" required />

  <div className="flex justify-end gap-2 pt-4">
    <Button type="button" variant="outline" onClick={onCancel}>
      Cancel
    </Button>
    <Button type="submit" variant="primary">
      Save
    </Button>
  </div>
</form>
```

---

## Modal Examples

### Form Modal

```jsx
<Modal isOpen={isOpen} onClose={handleClose} title="Add New User" size="lg">
  <form onSubmit={handleSubmit} className="space-y-4">
    <Input label="Name" required />
    <Input label="Email" type="email" required />

    <div className="flex justify-end gap-2 mt-6">
      <Button variant="outline" onClick={handleClose}>
        Cancel
      </Button>
      <Button type="submit" variant="primary">
        Create
      </Button>
    </div>
  </form>
</Modal>
```

### Confirmation Modal

```jsx
<Modal
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  title="Confirm Delete"
  size="sm"
>
  <p className="text-sm text-gray-700 mb-4">
    Are you sure? This action cannot be undone.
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

---

## Table with Actions

```jsx
const columns = [
  {
    header: "Name",
    accessor: "name",
    Cell: ({ row }) => (
      <div className="flex items-center">
        <Avatar src={row.avatar} name={row.name} size="sm" />
        <span className="ml-3 text-sm font-medium">{row.name}</span>
      </div>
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
        <Button size="sm" variant="danger" onClick={() => handleDelete(row.id)}>
          Delete
        </Button>
      </div>
    ),
  },
];

<SharedTable
  data={users}
  columns={columns}
  loading={loading}
  onRowClick={(row) => navigate(`/users/${row.id}`)}
/>;
```

---

## API Integration Pattern

```jsx
function ResourceManager() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // Load
  const loadData = async () => {
    setLoading(true);
    try {
      const response = await api.resource.getAll();
      setData(response.data);
    } catch (error) {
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
      loadData();
    } catch (error) {
      toast.error('Failed to create');
    }
  };

  // Update
  const handleUpdate = async (id, formData) => {
    try {
      await api.resource.update(id, formData);
      toast.success('Updated successfully');
      loadData();
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  // Delete
  const handleDelete = async (id) => {
    try {
      await api.resource.delete(id);
      toast.success('Deleted successfully');
      loadData();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    // JSX
  );
}
```

---

## Color Classes Quick Reference

```jsx
// Backgrounds
bg-white          // Cards, modals
bg-gray-50        // Page background
bg-blue-50        // Subtle highlight

// Text
text-gray-900     // Headings
text-gray-700     // Body text
text-gray-500     // Helper text
text-blue-600     // Links, active states
text-red-600      // Errors
text-green-600    // Success

// Borders
border-gray-200   // Default borders
border-blue-500   // Focus states
border-red-500    // Error states

// Buttons
bg-blue-600 hover:bg-blue-700  // Primary
border border-gray-300 hover:bg-gray-50  // Outline
bg-red-600 hover:bg-red-700  // Danger
```

---

## Common Class Patterns

```jsx
// Card
className = "bg-white rounded-xl shadow-sm border border-gray-100 p-6";

// Input
className =
  "w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500";

// Button
className =
  "px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors";

// Heading
className = "text-2xl font-bold text-gray-900";

// Label
className = "block text-sm font-medium text-gray-700 mb-1";

// Helper Text
className = "text-sm text-gray-500 mt-1";

// Badge
className =
  "px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700";

// Grid
className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4";

// Flex
className = "flex items-center justify-between gap-4";

// Space
className = "space-y-4"; // Vertical spacing
className = "space-x-2"; // Horizontal spacing
```

---

## Responsive Patterns

```jsx
// Grid Responsive
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

// Flex Responsive
<div className="flex flex-col lg:flex-row gap-4">

// Text Size Responsive
<h1 className="text-xl md:text-2xl lg:text-3xl">

// Padding Responsive
<div className="p-4 md:p-6 lg:p-8">

// Hide/Show Responsive
<div className="hidden lg:block">Desktop Only</div>
<div className="lg:hidden">Mobile Only</div>
```

---

## Button Variants Quick Reference

```jsx
<Button variant="primary">Primary Action</Button>
<Button variant="outline">Secondary Action</Button>
<Button variant="danger">Delete</Button>
<Button variant="ghost">Cancel</Button>
<Button variant="success">Approve</Button>

<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

<Button loading>Processing...</Button>
<Button disabled>Unavailable</Button>
```

---

## Status Badges

```jsx
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="danger">Inactive</Badge>
<Badge variant="info">New</Badge>
<Badge variant="default">Draft</Badge>
```

---

## Toast Notifications

```jsx
const { toast } = useToast();

toast.success("Operation successful");
toast.error("Operation failed");
toast.warning("Please review");
toast.info("New update available");
```

---

## Loading States

```jsx
// Button
<Button loading>Saving...</Button>;

// Spinner
{
  loading ? <Spinner size="lg" /> : <Content />;
}

// Table
<SharedTable data={data} loading={loading} />;
```

---

## Empty States

```jsx
<EmptyState
  icon={Users}
  title="No users found"
  description="Get started by adding your first user."
  action={
    <Button variant="primary">
      <Plus className="w-4 h-4 mr-2" />
      Add User
    </Button>
  }
/>
```

---

## Validation Pattern

```jsx
const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};

  if (!formData.email) {
    newErrors.email = "Email is required";
  } else if (!isValidEmail(formData.email)) {
    newErrors.email = "Invalid email format";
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
    // Submit
  }
};
```

---

## Icon Sizes

```jsx
<Plus className="w-4 h-4" />  // Small (buttons)
<Search className="w-5 h-5" />  // Medium (nav)
<Check className="w-6 h-6" />  // Large (headers)
<X className="w-8 h-8" />  // XL (empty states)
```

---

## Tab Navigation

```jsx
const [activeTab, setActiveTab] = useState("overview");

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "details", label: "Details" },
  { id: "settings", label: "Settings" },
];

<div className="border-b border-gray-200">
  <nav className="flex space-x-8 px-6">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className={cn(
          "py-4 px-1 border-b-2 font-medium text-sm",
          activeTab === tab.id
            ? "border-blue-500 text-blue-600"
            : "border-transparent text-gray-500 hover:text-gray-700",
        )}
      >
        {tab.label}
      </button>
    ))}
  </nav>
</div>;
```

---

## File Structure for iConnect

```
apps/iconnect/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Footer.jsx
│   │   └── [feature]/
│   │       ├── [Feature]List.jsx
│   │       ├── [Feature]Form.jsx
│   │       └── [Feature]Detail.jsx
│   ├── pages/
│   │   ├── Dashboard/
│   │   │   └── index.jsx
│   │   ├── [Module]/
│   │   │   ├── index.jsx
│   │   │   ├── List.jsx
│   │   │   ├── Create.jsx
│   │   │   └── Edit.jsx
│   │   └── Auth/
│   │       ├── Login.jsx
│   │       └── Register.jsx
│   ├── api/
│   │   └── iconnect.js
│   ├── context/
│   │   └── IConnectContext.jsx
│   ├── utils/
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── App.jsx
│   └── main.jsx
```

---

## Essential Settings

### tailwind.config.js

```javascript
import tailwindPreset from "@inexus/config/tailwind.preset";

export default {
  presets: [tailwindPreset],
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "../../packages/ui/src/**/*.{js,jsx}",
  ],
};
```

### package.json (dependencies)

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.x",
    "lucide-react": "^0.x",
    "@inexus/api": "workspace:*",
    "@inexus/auth": "workspace:*",
    "@inexus/config": "workspace:*",
    "@inexus/ui": "workspace:*",
    "@inexus/hooks": "workspace:*"
  }
}
```

---

## Checklist for New Pages

- [ ] Import shared components from `@inexus/packages/ui`
- [ ] Use consistent spacing (`p-6`, `space-y-6`)
- [ ] Include PageHeader with title and actions
- [ ] Wrap content in Cards where appropriate
- [ ] Handle loading states with Spinner
- [ ] Show toast notifications for user actions
- [ ] Implement error handling with try-catch
- [ ] Use proper form validation
- [ ] Ensure responsive design (test mobile)
- [ ] Add proper ARIA labels for accessibility
- [ ] Test keyboard navigation
- [ ] Verify color contrast (text on background)

---

## Testing a New Component

```jsx
import { render, screen, fireEvent } from "@testing-library/react";
import MyComponent from "./MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Title")).toBeInTheDocument();
  });

  it("handles user interaction", () => {
    const onClick = jest.fn();
    render(<MyComponent onClick={onClick} />);

    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalled();
  });
});
```

---

## Common Pitfalls to Avoid

❌ **Don't:**

- Mix different styling approaches (inline styles + Tailwind)
- Use arbitrary colors (`bg-[#123456]`) instead of palette
- Forget to handle loading/error states
- Skip accessibility attributes (aria-label, etc.)
- Use component-level state for global data
- Hardcode API URLs

✅ **Do:**

- Use shared components from `@inexus/ui`
- Stick to the color palette from Tailwind preset
- Always show loading states during async operations
- Include proper ARIA labels and keyboard navigation
- Use context/store for shared state
- Use API client from `@inexus/api`

---

## Need Help?

1. **Check Full Guide:** See [ICONNECT_UI_UX_DESIGN_GUIDE.md](./ICONNECT_UI_UX_DESIGN_GUIDE.md)
2. **Reference Apps:** Look at iTimegov and iPersonnel implementations
3. **Component Docs:** Check `packages/ui/src/components/`
4. **Ask Team:** Reach out on Slack #dev-support

---

**Quick Start Version:** 1.0  
**Last Updated:** January 2025
