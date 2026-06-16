# Spacecraft Builder 🚀

A React application for building spacecraft by managing an inventory with a comprehensive form interface. This project demonstrates React fundamentals including component-based architecture, state management, and form handling.

## Project Structure

```
src/
├── index.jsx                          # Application entry point
├── components/
│   ├── SpacecraftBuilder.jsx         # Main component managing inventory state
│   ├── ItemForm.jsx                  # Form for adding new items with validation
│   ├── InventoryDisplay.jsx          # Container displaying all inventory items
│   ├── ItemCard.jsx                  # Displays individual item details
│   └── ItemAction.jsx                # Delete action button component
└── styles/
    └── index.css                     # Global styles and component styling

public/
└── index.html                        # HTML template

package.json                          # Project dependencies and scripts
vite.config.js                        # Vite configuration
```

## Component Architecture

```
SpacecraftBuilder (Parent - State Management)
├── ItemForm (Child - Form Input)
│   └── Callback: onAddItem
├── InventoryDisplay (Child - Display Items)
│   ├── ItemCard (Grandchild - Item Details)
│   └── ItemAction (Grandchild - Delete Action)
│       └── Callback: onDeleteItem
```

## Component Descriptions

### SpacecraftBuilder
The main parent component that manages the inventory state. It maintains an array of items and provides callback functions to child components for adding and deleting items.

### ItemForm
A controlled form component that:
- Collects user input for item name, quantity, and purpose
- Validates all fields on submission (all fields required)
- Highlights invalid fields with error messages
- Clears the form after successful submission
- Calls the `onAddItem` callback to update parent state

### InventoryDisplay
A stateless component that:
- Receives inventory array and delete callback as props
- Renders a grid of items or an empty state message
- Maps over inventory items and renders ItemCard and ItemAction for each

### ItemCard
A presentational component that displays:
- Item name
- Quantity badge
- Purpose/description

### ItemAction
A component with a delete button that:
- Calls the `onDeleteItem` callback with the item's ID
- Handles the deletion of items from inventory

## Installation and Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Features

✨ **Add Items**: Fill in the form with item name, quantity, and purpose
📦 **View Inventory**: Items are displayed in an attractive grid layout
❌ **Delete Items**: Remove items from inventory with the delete button
✓ **Form Validation**: All fields are required and errors are highlighted
🎨 **Responsive Design**: Works seamlessly on desktop and mobile devices
💫 **Smooth Animations**: Transitions and hover effects for better UX

## Technologies Used

- **React 18.2.0**: UI library for building components
- **Vite**: Fast development build tool
- **CSS3**: Styling with gradients and animations

## How to Use

1. Enter an item name (e.g., "Solar Panel")
2. Enter the quantity (e.g., 5)
3. Describe the purpose of the item
4. Click "Add Item to Inventory"
5. View your items in the inventory grid below
6. Delete items using the 🗑️ Delete button on each item card

---

**Built as a React learning exercise for mastering forms and component composition.**
