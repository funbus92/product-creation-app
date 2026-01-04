# Product Creation Application

A React application for creating products using the API at [api.oluwasetemi.dev](https://api.oluwasetemi.dev/). This application demonstrates two different approaches to form handling and validation:

1. **Vanilla Version**: Custom form handling without any form library
2. **Form Library Version**: Using React Hook Form with Yup validation

## Features

- ✅ Two form implementations (with and without form library)
- ✅ Comprehensive form validation
- ✅ Real-time validation feedback
- ✅ Accessible form inputs with proper labels
- ✅ Error messages displayed inline
- ✅ Loading states during submission
- ✅ Success/error notifications
- ✅ Modern, responsive UI design

## Project Structure

```
product-creation-app/
├── src/
│   ├── components/
│   │   ├── ProductFormVanilla.jsx      # Form without library
│   │   └── ProductFormWithLibrary.jsx  # Form with React Hook Form + Yup
│   ├── services/
│   │   └── api.js                      # API service for product creation
│   ├── utils/
│   │   └── validation.js               # Validation utilities (vanilla version)
│   ├── App.jsx                          # Main app component
│   ├── main.jsx                         # Entry point
│   └── index.css                        # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## Installation

1. Navigate to the project directory:
```bash
cd product-creation-app
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Form Fields

### Required Fields
- **Product Name**: 2-100 characters
- **Description**: 10-1000 characters
- **Price**: Must be a positive number (max 1,000,000)
- **Category**: Must select from predefined categories

### Optional Fields
- **Inventory**: Stock quantity (must be non-negative if provided)
- **Image URL**: Valid URL format (if provided)

## Validation Rules

### Vanilla Version
- Custom validation functions in `src/utils/validation.js`
- Real-time validation on blur and change events
- Manual error state management

### Form Library Version
- Yup schema for validation rules
- React Hook Form for form state management
- Automatic error handling and display

## API Integration

The application integrates with the Products API endpoint:
- **Endpoint**: `POST https://api.oluwasetemi.dev/products`
- **Service**: `src/services/api.js`

## Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **React Hook Form**: Form state management (library version)
- **Yup**: Schema validation (library version)
- **Axios**: HTTP client for API requests

## Best Practices Implemented

1. **Clear Error Messages**: Specific, actionable error messages
2. **Real-time Validation**: Immediate feedback as users type
3. **Inline Validation**: Error messages displayed next to relevant fields
4. **Accessibility**: Proper labels, ARIA attributes, and semantic HTML
5. **User Feedback**: Loading states and success/error notifications
6. **Form Reset**: Automatic form reset after successful submission

## Switching Between Versions

Use the toggle buttons at the top of the application to switch between:
- **Without Form Library**: Custom vanilla implementation
- **With Form Library**: React Hook Form + Yup implementation

Both versions provide the same functionality and validation rules, demonstrating different approaches to form handling.


