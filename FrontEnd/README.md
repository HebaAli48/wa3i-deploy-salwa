# Wa3i

## Table of Contents

1. [Introduction](#introduction)
2. 4. [Getting Started](#getting-started)
   - [Installation](#installation)
3. [Components](#components)
4. [License](#license)
5. [Acknowledgments](#acknowledgments)

## Introduction

Briefly introduce your project. Include its purpose, main features, and any other relevant information.

## Getting Started

### Installation

To run the project locally, follow these steps:

1. Open a terminal and navigate to the project directory.
2. Change directory to the `wa3i-app` folder:

   ```bash
   cd wa3i-app
   ```

3. Run the following command to install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

This will launch the project locally, and you can access it in your web browser at [http://localhost:5173](http://localhost:5173).

# Components

## Navbar Component

The `Navbar` component is a flexible and customizable React component that serves as the navigation bar for a web application.

### Props

- **showLeftMenu**: Boolean - Determines whether the left-side menu should be displayed.
- **showRightMenu**: Boolean - Determines whether the right-side menu should be displayed.
- **items**: Array - An array of objects representing items in the right-side menu.
- **index**: Number - The index of the active item in the right-side menu.
- **leftMenuItems**: Array - An array of strings representing items in the left-side menu.
- **showLeftDropDown**: Boolean - Determines whether the left-side dropdown menu should be displayed.

### Structure

The component is divided into three main sections:

1. **Top Navigation Bar:**

   - Displays navigation links for various sections of the application.

2. **Header:**

   - Displays the application's logo on the left side.
   - Includes a search bar and a sign-in button on the right side.

3. **Tabs and Menus:**
   - Displays tabs for different user categories.
   - Conditional rendering of the right-side menu and left-side menu based on props.
   - Uses the `Tab` component for each category tab.
   - Displays the left-side menu or dropdown menu based on the corresponding props.

### Usage

```jsx
<Navbar
  showLeftMenu={true}
  showRightMenu={true}
  items={/* Array of right-side menu items */}
  index={/* Index of the active right-side menu item */}
  leftMenuItems={/* Array of left-side menu items */}
  showLeftDropDown={true}
/>
```

## AccountPopUp Component

The `AccountPopUp` component is a versatile React modal designed to handle various account-related actions within your web application. It provides a user-friendly interface for tasks such as logging in, signing up, and password recovery.

### Component Props

The `AccountPopUp` component accepts the following props:

- **`index`** (Number, required): The index of the active content within the modal.

- **`isOpen`** (Boolean, required): A boolean indicating whether the modal is open or closed.

- **`closeModal`** (Function, required): A function to close the modal.

```jsx
// Example usage:
const App = () => {
  // ... (State and other necessary logic)

  return (
    <div>
      {/* ... (Other components) */}
      <AccountPopUp index={...} isOpen={...} closeModal={...} />
    </div>
  );
};

export default App;
```

# Badge Component

The `Badge` component is a clickable badge with an animated border on hover. It is commonly used to navigate to a specific link.

## Usage

```jsx
import React from "react";
import { Badge } from "your-components-library"; // Replace with your actual import path

const YourComponent = () => {
  // ... (Your component logic)

  return (
    <div>
      {/* ... (Other components) */}
      <Badge
        text="Your Badge Text"
        title="Your Badge Title"
        image="path/to/your/image.jpg"
        link="/your-route"
      />
    </div>
  );
};

export default YourComponent;
```

# Calendar Component

The `Calendar` component is a customizable calendar component for React. It allows you to display a calendar, highlight specific dates, and handle date selection.

## Usage

```jsx
import React from "react";
import { Calendar } from "your-calendar-package-name"; // Replace with your actual import path

const YourComponent = () => {
  const sampleDates = [
    {
      dates: ["2023-12-01", "2023-12-15"],
      svg: <YourSvgComponent />,
    },
    // Add more date information as needed
  ];

  return (
    <div>
      {/* ... (Other components) */}
      <Calendar dates={sampleDates} />
    </div>
  );
};

export default YourComponent;
```

## Calendar Props

```jsx
import React from "react";
import { Calendar } from "your-calendar-package-name"; // Replace with your actual import path

const YourComponent = () => {
  const sampleDates = [
    {
      dates: ["2023-12-01", "2023-12-15"],
      svg: <YourSvgComponent />,
    },
    // Add more date information as needed
  ];

  return (
    <div>
      {/* ... (Other components) */}
      <Calendar dates={sampleDates} />
    </div>
  );
};

export default YourComponent;
```

# EmptyCard Component

The `EmptyCard` component is a customizable card component for React. It provides a clickable card layout with an image, text, and an additional line of text.

## Usage

```jsx
import React from "react";
import { EmptyCard } from "your-empty-card-package-name"; // Replace with your actual import path

const YourComponent = () => {
  const sampleImage = "path/to/your/image.jpg"; // Replace with your actual image path

  return (
    <div>
      {/* ... (Other components) */}
      <EmptyCard
        image={sampleImage}
        text="Your main text"
        text2="Your additional text"
        link="/your-route" // Replace with your actual route
        shadow="your-shadow-class" // Replace with your actual shadow class
      />
    </div>
  );
};

export default YourComponent;
```

## Button Component

The `Button` component is a React component that represents a simple button element.

### Props

- **onClick**: `Function` - A callback function to be executed when the button is clicked.

- **type**: `String` - The type of the button. (e.g., "button", "submit", "reset")

- **children**: `ReactNode` - The content to be rendered inside the button.

- **className**: `String` - Additional class name for styling purposes.

### Usage

```jsx
import React from "react";
import Button from "./Button";

const MyParentComponent = () => {
  const handleButtonClick = () => {
    // Handle button click logic here
  };

  return (
    <div>
      {/* Other components or content */}

      {/* Example of using the Button component */}
      <Button
        onClick={handleButtonClick}
        type="button"
        className="custom-styling"
      >
        Click me!
      </Button>

      {/* Other components or content */}
    </div>
  );
};

export default MyParentComponent;
```

## CardWithImage Component

The `CardWithImage` component is designed to represent a styled card with an image, title, tag, and text content. It is suitable for showcasing content in a visually appealing manner, such as feature highlights, project summaries, or any scenario where an image, title, tag, and descriptive text need to be displayed together.

## Props

The `CardWithImage` component accepts the following props:

### `title`

- **Type**: String
- **Required**: Yes
- **Description**: The title to be displayed in the card.

### `image`

- **Type**: String
- **Required**: Yes
- **Description**: The URL or path to the image to be displayed in the card.

### `tagText`

- **Type**: String
- **Required**: Yes
- **Description**: The text to be displayed in the tag associated with the card.

### `text`

- **Type**: String
- **Required**: Yes
- **Description**: The main text content to be displayed in the card.

### `color`

- **Type**: String
- **Required**: Yes
- **Description**: The color of the tag associated with the card.

## Example Usage

```jsx
import React from "react";
import CardWithImage from "./CardWithImage";

const MyComponent = () => {
  return (
    <CardWithImage
      title="Sample Title"
      image="path/to/image.jpg"
      tagText="Sample Tag"
      text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      color="#FF5733"
    />
  );
};

export default MyComponent;
```

## Carousel Component

The `Carousel` component is a customizable image carousel built with [react-alice-carousel](https://github.com/maxmarinich/react-alice-carousel). It provides previous and next buttons, as well as responsive behavior for different screen sizes.

### Example Usage

```jsx
import React from "react";
import Carousel from "./Carousel";

const MyComponent = () => {
  const carouselItems = [
    // Add your carousel items here, each item should be an object with content.
    // Example: { content: <img src="path/to/image.jpg" alt="Description" /> }
  ];

  return <Carousel items={carouselItems} />;
};

export default MyComponent;
```

### Props

- **items** (`array`, required): An array of objects, where each object represents a carousel item. Each object should have a `content` property containing the JSX content of the item.

- **startIndex** (`number`, optional): The index of the item that should be displayed first when the carousel is rendered. Defaults to `0`.

# CircularImageWithText Component

The `CircularImageWithText` component is a React component that displays an image within a circular container, along with accompanying text. It provides flexibility in positioning the text either above or below the circular image.

### Props

- **text** (`string`, required): The main text to be displayed below the circular image.

- **image** (`string`, required): The URL or source of the image to be displayed within the circular container.

- **textAbove** (`boolean`, optional): If `true`, the text will be displayed above the circular image; if `false` or not provided, the text will be displayed below the circular image.

## Usage

```jsx
import React from "react";
import CircularImageWithText from "./CircularImageWithText";

const ExampleComponent = () => {
  return (
    <div className="relative">
      <CircularImageWithText
        text="Your Text Here"
        image="path/to/your/image.jpg"
        textAbove={true} // or omit this prop for text below the image
      />
    </div>
  );
};

export default ExampleComponent;
```

# CourseCard Component

The `CourseCard` component is a React component that represents a course card with an image, title, and additional text. It provides a visually appealing way to display information about a course.

##Props

- **text** (type: string, required)
  The text to be displayed below or above the circular image.

- **image** (type: string, required)
  The URL or source of the circular image.

- **textAbove** (type: boolean, optional)
  A boolean flag to determine whether the text should be displayed above (true) or below (false) the circular image. If not provided, the default is false.

## Usage

```jsx
import React from "react";
import CourseCard from "./CourseCard";

const ExampleComponent = () => {
  return (
    <div className="relative">
      <CourseCard
        color="bg-[your-color]" // Replace with the desired background color class
        title="Course Title"
        text="Short description or additional information about the course."
        image="path/to/your/image.jpg"
      />
    </div>
  );
};

export default ExampleComponent;
```

# CourseDownloadCard Component

The `CourseDownloadCard` component is a React component designed to represent a downloadable course card. It features an image, course details, and a registration button.

## Props

- **`color`** (`string`, required): The background color of the card header and registration button. Use a valid Tailwind CSS color class or provide a custom color.

- **`image`** (`string`, required): The URL or source of the image to be displayed at the top of the card.

- **`text`** (`string`, required): The text or title associated with the course.

## Usage

```jsx
import React from "react";
import CourseDownloadCard from "./CourseDownloadCard";
import courseImage from "../assets/images/teen.png";

const ExampleComponent = () => {
  return (
    <div>
      {/* ... (Other components) */}
      <CourseDownloadCard
        color="bg-primary" // Replace with your desired background color
        image={courseImage}
        text="Course Title or Description"
      />
      {/* ... (Other components) */}
    </div>
  );
};

export default ExampleComponent;
```

## List Component

The `List` component is a React component used for rendering a list of items, typically used for displaying the latest news.

### Props

- **latestNews**: Array - An array of strings representing the latest news items to be displayed in the list.

### Structure

The component generates an unordered list (`ul`) with list items (`li`) for each news item provided in the `latestNews` prop.

Each list item contains a paragraph (`p`) element with a specified style for rendering the news text.

### Usage

````jsx
<List latestNews={/* Array of latest news items */} />


# CourseMoreInfoCard Component

The `CourseMoreInfoCard` component is a React component designed to display additional information about a course. It features an image, course details, and a "Learn More" button.

## Props

- **`text`** (`string`, required): The text or description associated with the course.

- **`color`** (`string`, required): The background color of the card header and the "Learn More" button. Use a valid Tailwind CSS color class or provide a custom color.

- **`image`** (`string`, required): The URL or source of the image to be displayed at the top of the card.

## Usage

```jsx
import React from "react";
import CourseMoreInfoCard from "./CourseMoreInfoCard";
import courseImage from "../assets/images/course-image.jpg";

const ExampleComponent = () => {
  return (
    <div>
      {/* ... (Other components) */}
      <CourseMoreInfoCard
        color="bg-primary" // Replace with your desired background color
        image={courseImage}
        text="Detailed information about the course. Provide a comprehensive overview and key details."
      />
      {/* ... (Other components) */}
    </div>
  );
};

export default ExampleComponent;
````

# CourseRegisterCard Component

The `CourseRegisterCard` component is a React component designed to display information about registering for a course. It features an image, course details, and a registration button.

## Props

- **`color`** (`string`, required): The background color of the card header and the registration button. Use a valid Tailwind CSS color class or provide a custom color.

- **`title`** (`string`, required): The title or label associated with the course registration.

- **`text`** (`string`, required): The text or description associated with the course.

- **`image`** (`string`, required): The URL or source of the image to be displayed at the top of the card.

## Usage

```jsx
import React from "react";
import CourseRegisterCard from "./CourseRegisterCard";
import courseImage from "../assets/images/course-image.jpg";

const ExampleComponent = () => {
  return (
    <div>
      {/* ... (Other components) */}
      <CourseRegisterCard
        color="bg-primary" // Replace with your desired background color
        title="Register Now"
        text="Learn more about our courses and register today to start your educational journey."
        image={courseImage}
      />
      {/* ... (Other components) */}
    </div>
  );
};

export default ExampleComponent;
```

# CoursesPopup Component

The `CoursesPopup` component is a React component that represents a modal popup for displaying courses. It provides functionality for opening and closing the popup and includes a grid layout for showcasing course images.

## Props

- **`isOpen`** (`boolean`, required): Indicates whether the popup is open or closed.

- **`onClose`** (`function`, required): A callback function to close the popup.

- **`children`** (`ReactNode`, optional): Content to be displayed within the popup. This can include additional information, buttons, or any other elements you want to include.

## Usage

```jsx
import React from "react";
import CoursesPopup from "./CoursesPopup";

const ExampleComponent = () => {
  const [isPopupOpen, setPopupOpen] = React.useState(false);

  const handleOpenPopup = () => {
    setPopupOpen(true);
  };

  const handleClosePopup = () => {
    setPopupOpen(false);
  };

  return (
    <div>
      {/* ... (Other components) */}
      <button onClick={handleOpenPopup}>Open Courses Popup</button>
      <CoursesPopup isOpen={isPopupOpen} onClose={handleClosePopup}>
        {/* Add any additional content you want to display within the popup */}
      </CoursesPopup>
      {/* ... (Other components) */}
    </div>
  );
};

export default ExampleComponent;
```

# CustomizedVideo Component

The `CustomizedVideo` component is a React component that displays a customized video player with play/pause functionality. It allows you to provide a custom play button and includes default video controls when the video is playing.

## Props

- **`color`** (`string`, required): The color used for the rounded play button and the circular progress ring.

- **`width`** (`string`, required): The width of the video player. Example values: `w-full`, `w-96`, etc.

- **`video`** (`string`, required): The URL or path to the video file.

- **`shadow`** (`string`, required): The shadow class for adding a drop shadow effect to the video player.

## Usage

```jsx
import React from "react";
import CustomizedVideo from "./CustomizedVideo";

const ExampleComponent = () => {
  const videoUrl = "path/to/your/video.mp4";

  return (
    <div>
      {/* ... (Other components) */}
      <CustomizedVideo
        color="your-color-class"
        width="your-width-class"
        video={videoUrl}
        shadow="your-shadow-class"
      />
      {/* ... (Other components) */}
    </div>
  );
};

export default ExampleComponent;
```

# DropDown Component

The `DropDown` component is a React component designed to render a dropdown menu with categories. It provides a clean and interactive way to navigate through different categories.

##Usage

```jsx
// App.js

import React from "react";
import DropDown from "./DropDown";

const App = () => {
  const categories = ["Category 1", "Category 2", "Category 3"];

  return (
    <div>
      <DropDown items={categories} />}
    </div>
  );
};

export default App;
```

# FullBleedCarousel Component

The `FullBleedCarousel` component is a React carousel component built using the `react-slick` library. It provides a full-width carousel with customizable options.

## Usage

```jsx
import React from "react";
import FullBleedCarousel from "./FullBleedCarousel";

const YourComponent = () => {
  // Your carousel items (React components or elements)
  const carouselItems = [<YourItem1 />, <YourItem2 />, <YourItem3 />];

  return (
    <div>
      <FullBleedCarousel items={carouselItems} />
    </div>
  );
};

export default YourComponent;
```

# FullPagePopup Component

The `FullPagePopup` component is a React component that provides a full-page popup with a close button. It is designed to serve as an overlay for displaying additional content or user interactions.

## Usage

Import the `FullPagePopup` component into your React application and integrate it as follows:

```jsx
import React, { useState } from "react";
import FullPagePopup from "./FullPagePopup";

const YourComponent = () => {
  const [isPopupOpen, setPopupOpen] = useState(false);

  const openPopup = () => {
    setPopupOpen(true);
  };

  const closePopup = () => {
    setPopupOpen(false);
  };

  return (
    <div>
      {/* Trigger to open the popup */}
      <button onClick={openPopup}>Open Popup</button>

      {/* FullPagePopup component */}
      {isPopupOpen && (
        <FullPagePopup onClose={closePopup}>
          {/* Content inside the popup */}
          <h1>Your Popup Content Goes Here</h1>
          <p>More details or form fields can be added here.</p>
        </FullPagePopup>
      )}
    </div>
  );
};

export default YourComponent;
```

# IconTextCard Component

The `IconTextCard` component is a React component designed to display a card with an icon, title, and text. It provides an interactive hover effect and an optional overlay. This component is suitable for showcasing information or features in a visually appealing manner.

## Usage

Import the `IconTextCard` component into your React application and integrate it as follows:

```jsx
import React from "react";
import IconTextCard from "./IconTextCard";

const YourComponent = () => {
  return (
    <div>
      <IconTextCard
        imageUrl="path/to/your/image.png"
        title="Your Title"
        text="Your descriptive text goes here. Provide information or details about the feature or content you are showcasing."
        color="#00ADEF"
        outline="border-2 border-solid border-gray-300"
      />
    </div>
  );
};

export default YourComponent;
```

# IconTitleCard Component

The `IconTitleCard` component is a React component designed to display a card with an icon, title, and text. It provides a clean and modern appearance, suitable for various use cases.

## Usage

Import the `IconTitleCard` component into your React application and integrate it as follows:

```jsx
import React from "react";
import IconTitleCard from "./IconTitleCard";

const YourComponent = () => {
  return (
    <div>
      <IconTitleCard
        text="Your text goes here. Provide information or details about the content you are showcasing."
        Color="text-primary" // Use Tailwind CSS text color classes
        shadow="shadow-lg" // Use Tailwind CSS shadow classes
        image="path/to/your/image.png" // URL or path to the image
      />
    </div>
  );
};

export default YourComponent;
```

# ImageTitleTextCard Component

The `ImageTitleTextCard` component is a reusable React component that represents a card with an image, title, and text. It is designed to be clickable, navigating to a specified link when clicked. The component provides customization options for various styles.

## Props

- **title**: The title of the card.
- **text**: The descriptive text content of the card.
- **shadow**: Box shadow style for the card.
- **color**: Background color of the card.
- **link**: The link that the card navigates to when clicked.
- **outlineColor**: Color of the outline on hover.
- **image**: Source URL for the image displayed on the card.

## Usage

```jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import ImageTitleTextCard from "./ImageTitleTextCard"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <ImageTitleTextCard
        title="Sample Title"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        shadow="shadow-md"
        color="bg-blue-200"
        link="/sample-link"
        outlineColor="blue-500"
        image="https://example.com/sample-image.jpg"
      />
    </div>
  );
};

export default MyComponent;
```

# ImageWithHalfOverlay Component

The `ImageWithHalfOverlay` component is a React component designed to display an image with an interactive half overlay. The overlay reveals additional information on mouse hover and provides a clean and stylish UI.

## Props

- **imageUrl**: The source URL of the image.
- **text**: The descriptive text content for the overlay.
- **title**: The title displayed in the overlay.
- **color**: The background color of the overlay.

## Usage

```jsx
import React from "react";
import ImageWithHalfOverlay from "./ImageWithHalfOverlay"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <ImageWithHalfOverlay
        imageUrl="https://example.com/sample-image.jpg"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        title="Sample Title"
        color="#3498db"
      />
    </div>
  );
};

export default MyComponent;
```

# ImageWithOverlay Component

The `ImageWithOverlay` component is a React component that displays an image with an interactive overlay. The overlay becomes visible on mouse hover, providing additional information and action buttons.

## Props

- **imageUrl**: The source URL of the image.
- **text**: The descriptive text content for the overlay.
- **title**: The title displayed in the overlay.
- **onClick**: A function to be executed when the user clicks on the overlay.

## Usage

```jsx
import React from "react";
import ImageWithOverlay from "./ImageWithOverlay"; // Adjust the import path as needed

const MyComponent = () => {
  const handleOverlayClick = () => {
    // Your custom logic here
    console.log("Overlay Clicked!");
  };

  return (
    <div>
      <ImageWithOverlay
        imageUrl="https://example.com/sample-image.jpg"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
        title="Sample Title"
        onClick={handleOverlayClick}
      />
    </div>
  );
};

export default MyComponent;
```

# LeftSideMenu Component

The `LeftSideMenu` component is a React component that displays a vertical menu on the left side of the screen. It is designed to show a list of items with navigation links.

## Props

- **items**: An array of strings representing the menu items.
- **index**: The index of the selected item.

## Usage

```jsx
import React from "react";
import LeftSideMenu from "./LeftSideMenu"; // Adjust the import path as needed

const MyComponent = () => {
  const menuItems = [
    { label: "Home", navigateTo: "/" },
    { label: "About Us", navigateTo: "/about" },
    { label: "Services", navigateTo: "/services" },
    // Add more items as needed
  ];

  return (
    <div>
      <LeftSideMenu items={menuItems} index={0} />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

# LinkWithIcon Component

The `LinkWithIcon` component is a React component designed to display a link with an accompanying icon. It provides a visual representation for the link along with a text label.

## Props

- **imageUrl**: The URL of the image/icon.
- **text**: The text label for the link.
- **link**: The URL or path to navigate to when the link is clicked.

## Usage

```jsx
import React from "react";
import LinkWithIcon from "./LinkWithIcon"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <LinkWithIcon imageUrl="icon.png" text="Visit Example" link="/example" />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

# Menu Component

The `Menu` component is a versatile React component designed to display a menu with customizable alignment and item options. It provides a clean and organized way to present a list of items with a highlighted selection.

## Props

- **align**: Alignment of the menu, such as `"left"`, `"right"`, or any custom class.
- **items**: An array of objects representing menu items. Each object should have a `text` property for the display text and a `navigateTo` property for the route to navigate to.
- **index**: The index of the currently selected item.

## Usage

```jsx
import React from "react";
import Menu from "./Menu"; // Adjust the import path as needed

const MyComponent = () => {
  const menuItems = [
    { text: "Home", navigateTo: "/" },
    { text: "About", navigateTo: "/about" },
    // Add more items as needed
  ];

  return (
    <div>
      <Menu align="right" items={menuItems} index={0} />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

# MoreInfo Component

The `MoreInfo` component is a React component designed to display additional information or actions related to a specific content, typically associated with an image. It provides a visually appealing way to present a call-to-action with an image background.

## Props

- **text**: The text to be displayed on the call-to-action button.
- **color**: The background color of the call-to-action section.
- **image**: The image URL to be used as the background.

## Usage

```jsx
import React from "react";
import MoreInfo from "./MoreInfo"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <MoreInfo
        text="اعرف المزيد"
        color="bg-primary" // Customize the background color
        image="your-image-url.jpg" // Replace with your actual image URL
      />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

# OneItemCarousel Component

The `OneItemCarousel` component is a React carousel component built using the `react-slick` library. It is designed to display a single item at a time in a carousel, allowing for a visually appealing presentation of images or content.

## Props

- **items**: An array of React components or elements to be displayed in the carousel.
- **color**: The color of the dots and arrows.
- **showDots**: Boolean to determine whether to display navigation dots.
- **ShowArrow**: Boolean to determine whether to display navigation arrows.
- **ArrowColor**: The color of the navigation arrows.
- **numberOfItems**: The number of items to show at once. Default is 1.

## Usage

```jsx
import React from "react";
import OneItemCarousel from "./OneItemCarousel"; // Adjust the import path as needed

const MyComponent = () => {
  const items = [
    <div key={1}>Item 1</div>,
    <div key={2}>Item 2</div>,
    <div key={3}>Item 3</div>,
    // Add more items as needed
  ];

  return (
    <div>
      <OneItemCarousel
        items={items}
        color="primary" // Customize the color
        showDots={true} // Set to false to hide dots
        ShowArrow={true} // Set to false to hide arrows
        ArrowColor="#FFFFFF" // Customize the arrow color
        numberOfItems={2} // Customize the number of items to show at once
      />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

# RectangleImage Component

The `RectangleImage` component is a React component designed to display an image with an overlay containing title and text. It provides a visually appealing way to present images with accompanying information.

## Props

- **color**: The background color of the overlay.
- **title**: The title or heading text to be displayed on the overlay.
- **text**: The descriptive text to be displayed on the overlay.
- **image**: The image source to be displayed.

## Usage

```jsx
import React from "react";
import RectangleImage from "./RectangleImage"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <RectangleImage
        color="primary" // Customize the background color
        title="Example Title" // Add your title text
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vel justo ut elit laoreet bibendum." // Add your descriptive text
        image="path/to/your/image.jpg" // Provide the image source
      />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

# RegisterNowCard Component

The `RegisterNowCard` component is a React component that displays a card with an image, text, and a "Register Now" button. It provides an interactive way to encourage users to register or sign up.

## Props

- **image**: The image source to be displayed on the card.
- **text**: The descriptive text to be displayed on the card.
- **title**: The title or heading text to be displayed on the bottom of the card.

## Usage

```jsx
import React from "react";
import RegisterNowCard from "./RegisterNowCard"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <RegisterNowCard
        image="path/to/your/image.jpg" // Provide the image source
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vel justo ut elit laoreet bibendum." // Add your descriptive text
        title="Register Now" // Customize the title text
      />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

# SafetyCard Component

The `SafetyCard` component is a React component that displays safety-related information in a card format. It includes an image, title, description, and a clickable icon for more details.

## Props

- **image**: The image source to be displayed on the card.
- **text**: The descriptive text providing safety information.
- **title**: The title or heading of the safety card.

## Usage

```jsx
import React from "react";
import SafetyCard from "./SafetyCard"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <SafetyCard
        image="path/to/your/image.jpg" // Provide the image source
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vel justo ut elit laoreet bibendum." // Add your safety-related information
        title="Safety Guidelines" // Customize the title text
      />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

## SearchBar Component

The `SearchBar` component is a React component that represents a search bar with an accompanying search icon. Users can input search queries, and the component provides a visually appealing design for search functionality.

### Usage

```jsx
import React from "react";
import SearchBar from "./SearchBar"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <SearchBar />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

## ServicesCard Component

The `ServicesCard` component is a React component that represents a card for displaying services. It includes an image, title, description, and a clickable arrow for navigation to a specific link.

### Usage

```jsx
import React from "react";
import ServicesCard from "./ServicesCard"; // Adjust the import path as needed

const MyComponent = () => {
  return (
    <div>
      <ServicesCard
        image="path/to/image.jpg"
        title="Service Title"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero."
        color="bg-primary" // Customize the background color
        ArrowColor="#FFFFFF" // Customize the arrow color
        link="/service-details" // Specify the link for navigation
      />
      {/* Your main content goes here */}
    </div>
  );
};

export default MyComponent;
```

## SlidingButton Component

A custom React button component with a sliding effect. This button transitions between two states, revealing different content when hovered.

### Usage

```jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import SlidingButton from "./SlidingButton";

const MyComponent = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Include SlidingButton with desired color and link */}
      <SlidingButton color="primary" link="/your-link">
        {/* Content to display when not hovered */}
        اعرف المزيد
      </SlidingButton>
    </div>
  );
};

export default MyComponent;
```

## Switcher Component

A React component that allows switching between different lists of items with associated buttons.

### Usage

```jsx
import React from "react";
import Switcher from "./Switcher";

const MyComponent = () => {
  // Define your lists of items
  const list1 = [...]; // Replace with your actual data
  const list2 = [...]; // Replace with your actual data
  const list3 = [...]; // Replace with your actual data

  return (
    <div>
      {/* Include the Switcher component with your lists and customization options */}
      <Switcher
        list1={list1}
        list2={list2}
        list3={list3}
        color="primary"  {/* Replace with your desired color */}
        dropShadow={true} {/* Set to true or false based on your preference */}
      />
    </div>
  );
};

export default MyComponent;
```

# YouthSliderCard Component

A React component representing a card for youth-related content with an image, text, and additional information.

## Usage

```jsx
import React from "react";
import YouthSliderCard from "./YouthSliderCard";

const MyComponent = () => {
  return (
    <div>
      {/* Include the YouthSliderCard component with your data and customization options */}
      <YouthSliderCard
        image="path/to/image.jpg"  {/* Replace with your actual image path */}
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit."  {/* Replace with your actual text */}
        bgcolor="#3498DB"  {/* Replace with your desired background color */}
        title="Youth Content Title"  {/* Replace with your actual title */}
        color="white"  {/* Replace with your desired text color */}
        smallBgColor="#F2F7FB"  {/* Replace with your desired small background color */}
        color2="text-black"  {/* Replace with your desired secondary text color */}
        date="Dec 25, 2023"  {/* Replace with your actual date */}
        onClick={() => {/* Define your onClick handler */}}
      />
    </div>
  );
};

export default MyComponent;
```

# Input Component

The `Input` component is a reusable React component designed for handling input fields with features such as value binding, placeholder, label, and custom styling.

## Props

- **onChange**: `Function` - A callback function triggered when the input value changes. It receives the new value as an argument.

- **placeholder**: `String` - The text to be displayed in the input field as a placeholder.

- **label**: `String (Optional)` - The label for the input field. If provided, it will be displayed above the input field.

- **className**: `String (Optional)` - Additional classes to be applied to the input for custom styling.

## State

- **value**: `String` - The current value of the input field, managed by the component's internal state.

## Usage

```jsx
import React, { useState } from "react";
import Input from "./Input";

const MyParentComponent = () => {
  // State to manage the value of the input field
  const [inputValue, setInputValue] = useState("");

  // Handler function to update the state when the input value changes
  const handleInputChange = (value) => {
    setInputValue(value);
  };

  return (
    <div>
      {/* Other components or content */}

      {/* Example of using the Input component */}
      <Input
        onChange={handleInputChange}
        placeholder="Enter your text here"
        label="My Input Label"
        className="custom-input-style"
      />

      {/* Displaying the current input value */}
      <p>Current Input Value: {inputValue}</p>

      {/* Other components or content */}
    </div>
  );
};

export default MyParentComponent;
```

# Tab Component

The `Tab` component is a simple React component designed to represent a tab in a user interface. It includes the title of the tab and provides a clickable area that, when clicked, triggers navigation to a specified link using the `react-router-dom` library.

## Props

- **link**: `String` - The URL to which the user should be navigated when the tab is clicked.

- **title**: `String` - The text to be displayed as the title of the tab.

- **classname**: `String (Optional)` - Additional classes to be applied to the tab for custom styling.

## Usage

```jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import Tab from "./Tab";

const MyParentComponent = () => {
  const navigate = useNavigate();

  return (
    <div>
      {/* Other components or content */}

      {/* Example of using the Tab component */}
      <Tab
        link="/example-route"
        title="Example Tab"
        classname="custom-tab-style"
      />

      {/* Other components or content */}
    </div>
  );
};

export default MyParentComponent;
```

# Tag Component

The `Tag` component is a simple React component designed to display a tag with customizable styling.

## Props

- **classname**: `String (Optional)` - Additional classes to be applied to the tag for custom styling.

- **text**: `String` - The text content of the tag.

## Usage

```jsx
import React from "react";
import Tag from "./Tag";

const MyParentComponent = () => {
  return (
    <div>
      {/* Other components or content */}

      {/* Example of using the Tag component */}
      <Tag classname="custom-tag-style" text="Example Tag" />

      {/* Other components or content */}
    </div>
  );
};

export default MyParentComponent;
```

# TitleWithIcon Component

The `TitleWithIcon` component is a React component that displays a title alongside an icon.

## Props

- **icon**: `String` - The URL or source of the icon image.

- **text**: `String` - The text content of the title.

## Usage

```jsx
import React from "react";
import TitleWithIcon from "./TitleWithIcon";

const MyParentComponent = () => {
  return (
    <div>
      {/* Other components or content */}

      {/* Example of using the TitleWithIcon component */}
      <TitleWithIcon icon="/path/to/icon.png" text="Example Title" />

      {/* Other components or content */}
    </div>
  );
};

export default MyParentComponent;
```

# Switcher Component

The `Switcher` component is a React component that displays a set of buttons to switch between different lists of items. It also displays a grid of `ImageTitleTextCard` components based on the currently selected list.

## Props

- **list1**: `Array` - The first list of items to be displayed.

- **list2**: `Array` - The second list of items to be displayed.

- **list3**: `Array` - The third list of items to be displayed.

- **color**: `String` - The color used for styling buttons and outlines.

- **className**: `String` - Additional class name for styling purposes.

- **dropShadow**: `Boolean` - If `true`, the `ImageTitleTextCard` components will have a drop shadow.

## Usage

```jsx
import React from "react";
import Switcher from "./Switcher";

const MyParentComponent = () => {
  // Define lists of items
  const list1 = [
    { image: "/path/to/image1.jpg", title: "Title 1", text: "Text 1" },
    // ... other items
  ];

  const list2 = [
    { image: "/path/to/image2.jpg", title: "Title 2", text: "Text 2" },
    // ... other items
  ];

  const list3 = [
    { image: "/path/to/image3.jpg", title: "Title 3", text: "Text 3" },
    // ... other items
  ];

  return (
    <div>
      {/* Other components or content */}

      {/* Example of using the Switcher component */}
      <Switcher
        list1={list1}
        list2={list2}
        list3={list3}
        color="#3498db"
        className="custom-styling"
        dropShadow={true}
      />

      {/* Other components or content */}
    </div>
  );
};

export default MyParentComponent;
```

## SignInButton Component

The `SignInButton` component is a React component that represents a sign-in button with a user icon.

### Props

- **None**: The `SignInButton` component doesn't accept any specific props.

### Usage

```jsx
import React, { useState } from "react";
import SignInButton from "./SignInButton";

const MyParentComponent = () => {
  // State to handle hover effect
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div>
      {/* Other components or content */}

      {/* Example of using the SignInButton component */}
      <SignInButton />

      {/* Other components or content */}
    </div>
  );
};

export default MyParentComponent;
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Technologies Used

- [Vite](https://vitejs.dev/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
