# IDG Tool Request & Inventory Management System

A comprehensive web application built with the MERN stack (MongoDB, Express.js, React, Node.js) for managing tool requests, inventory tracking, and administrative oversight in an engineering or laboratory environment.

## 🎯 What This System Does

This website serves as a digital bridge between tool users and administrators, streamlining the process of requesting, approving, and tracking tools in an organization's inventory. Think of it as a "digital tool library" where users can browse available equipment, submit requests with specific pickup and return dates, and administrators can efficiently manage the entire workflow.

## 🏗️ System Architecture

### Frontend (React)
- **Guest Page**: Public landing page where anyone can browse tools and submit requests
- **Admin Dashboard**: Secure area for administrators to manage tools and approve/deny requests
- **Login System**: Authentication gateway for administrative access
- **Real-time Updates**: Seamless synchronization between different views without page refreshes

### Backend (Node.js + Express)
- **RESTful API**: Clean endpoints for all tool operations
- **MongoDB Integration**: Flexible document storage for tool and request data
- **Data Validation**: Ensures data integrity and prevents malicious updates

### Database (MongoDB)
- **Flexible Schema**: Stores tool information, user requests, and approval statuses
- **Real-time Sync**: Immediate updates across all connected clients

## 🔄 How It Works

### For Tool Users (Guest Access)
1. **Browse Inventory**: View all available tools in a searchable, sortable table
2. **Check Availability**: See which tools are currently available for requests
3. **Submit Request**: Click the request button on any available tool
4. **Fill Form**: Provide your name, email, and desired pickup/return dates
5. **Wait for Approval**: Your request is sent to administrators for review

### For Administrators
1. **Review Requests**: See all pending tool requests in a dedicated view
2. **Approve/Deny**: Make decisions on each request with one click
3. **Manage Inventory**: Add new tools, edit existing ones, or remove obsolete equipment
4. **Track History**: Monitor all tool movements and request patterns

## 📊 Data Structure

Each tool in the system contains the following information:

```json
{
  "_id": "unique_mongodb_identifier",
  "tool_name": "Hammer",
  "tool_type": "mech",
  "last_calibration_date": "2024-06-10",
  "availability": true,
  "requested": false,
  "approved": "false",
  "req_date": "2025-02-23",
  "first_name": "",
  "last_name": "",
  "email": "",
  "pickup_date": "",
  "return_date": "",
  "updatedAt": "timestamp"
}
```

### Key Fields Explained
- **`tool_type`**: Categorizes tools as either "mech" (mechanical) or "elec" (electrical)
- **`availability`**: Boolean indicating if the tool can be requested
- **`requested`**: Boolean showing if someone has requested this tool
- **`approved`**: String with three possible values:
  - `"false"`: Tool is available (default state)
  - `"pending"`: Request submitted, waiting for admin approval
  - `"true"`: Request approved, tool is checked out

## 🚀 Key Features

### Smart Request System
- **Availability Logic**: Tools automatically become unavailable when requested
- **Date Management**: Users specify both pickup and return dates
- **Status Tracking**: Clear visibility into where each tool stands in the process

### Administrative Controls
- **Bulk Operations**: Approve or deny multiple requests efficiently
- **Inventory Management**: Full CRUD operations on tool records
- **Real-time Updates**: Changes appear instantly across all views

### User Experience
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Search & Filter**: Find tools quickly with real-time search
- **Sort Options**: Organize data by any relevant column
- **Form Validation**: Prevents incomplete submissions

## 🛠️ Technical Implementation

### Frontend Components
- **`App.jsx`**: Main routing and navigation structure
- **`Guest.jsx`**: Public tool browsing and request interface
- **`Admin.jsx`**: Administrative dashboard with approval workflows
- **`Search.jsx`**: Universal data display component with filtering
- **`PopUp.jsx`**: Modal system for forms and confirmations
- **`PopDisplay.jsx`**: Dynamic form rendering based on action type

### Backend API Endpoints
- **`GET /tool`**: Retrieve all tools
- **`GET /tool/:id`**: Get specific tool details
- **`POST /tool`**: Create new tool
- **`PATCH /tool/:id`**: Update existing tool
- **`DELETE /tool/:id`**: Remove tool from inventory

### Real-time Synchronization
The system uses custom browser events to keep all views synchronized:
- When a tool is added, all tables update immediately
- When a request is approved/denied, changes appear instantly
- When tools are edited or deleted, all views reflect the changes

## 🔐 Security Features

- **Field Validation**: Only authorized fields can be modified
- **Input Sanitization**: Prevents malicious data injection
- **Admin Authentication**: Protected routes for administrative functions
- **Data Integrity**: Consistent state management across all operations

## 📱 User Interface

### Guest View
- Clean, professional design with organization branding
- Prominent tool availability indicators
- Simple request forms with clear validation
- Easy navigation to administrative access

### Admin View
- Comprehensive overview of all system activity
- Quick-action buttons for common tasks
- Detailed information display for decision-making
- Efficient workflow management tools

## 🚦 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB instance (local or cloud)
- Modern web browser

### Installation
1. Clone the repository
2. Install dependencies: `npm install`
3. Configure database connection in `server/config.env`
4. Start the backend: `npm run dev` (from server directory)
5. Start the frontend: `npm run dev` (from IDG-site directory)

### Configuration
- Set `VITE_API_URL` environment variable to point to your backend
- Configure MongoDB connection string in server config
- Customize branding and styling as needed

## 🔧 Customization

The system is designed to be easily adaptable:
- **Branding**: Replace logos and color schemes
- **Fields**: Add or modify tool attributes
- **Workflows**: Customize approval processes
- **Integrations**: Connect with other organizational systems

## 📈 Future Enhancements

Potential areas for expansion:
- **Email Notifications**: Automated alerts for request status changes
- **Calendar Integration**: Sync with organizational scheduling systems
- **Reporting**: Analytics on tool usage and request patterns
- **Mobile App**: Native mobile application for field workers
- **Barcode Integration**: Physical tool tracking with QR codes

## 🤝 Contributing

This system is designed to be maintainable and extensible:
- Clear component separation and documentation
- Consistent coding patterns and error handling
- Comprehensive commenting for future developers
- Modular architecture for easy feature additions

## 📞 Support

For questions or issues:
- Review the code comments for implementation details
- Check the console for error messages
- Ensure database connectivity is working
- Verify all environment variables are set correctly
- Call Amara, Alex or Jeff (Reach us at idgcae@gmail.com)

---

**Built with ❤️ for efficient tool management**
