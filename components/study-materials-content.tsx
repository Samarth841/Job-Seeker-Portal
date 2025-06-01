"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import {
  BookOpen,
  FileText,
  Video,
  CheckCircle,
  Clock,
  Code,
  BarChart,
  Palette,
  Megaphone,
  Play,
  ExternalLink,
  Lock,
  Unlock,
  Star,
  BookMarked,
  CheckSquare,
  X,
  ArrowRight,
  Link,
} from "lucide-react"
import PdfViewer from "./pdf-viewer"
import VideoPlayer from "./video-player"

// Sample PDF URLs for demonstration
const samplePdfUrls = {
  "html-basics": "HTML Basics.pdf",
  "css-basics": "CSS Basics.pdf",
  "js-basics": "js Fundamentals.pdf",
  "es6-features": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF4.pdf",
  "react-intro": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF5.pdf",
  "react-hooks": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF6.pdf",
  "nextjs-intro": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF7.pdf",
  "app-router": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF8.pdf",
  "python-basics": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF9.pdf",
  "python-advanced": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF10.pdf",
  "pandas-intro": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF11.pdf",
  "data-cleaning": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF12.pdf",
  "viz-principles": "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF13.pdf",
  matplotlib: "https://www.w3.org/WAI/WCAG21/Techniques/pdf/PDF14.pdf",
}

// Sample video URLs for demonstration
const sampleVideoUrls = {
  "html-css-video": "html and css.mp4",
  "js-dom": "dom.mp4",
  "context-api": "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  "server-components": "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  "python-video": "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  "pandas-video": "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
  seaborn: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
}

// Sample exercises data
const exercisesData = {
  "html-css-exercise": {
    title: "Practical Exercises: HTML & CSS",
    description: "Practice exercises to reinforce your understanding of HTML and CSS concepts.",
    questions: [
      {
        id: 1,
        question: "Create a responsive navigation bar using flexbox",
        instructions: "Create a horizontal navigation bar that collapses into a hamburger menu on mobile devices.",
        hints: ["Use media queries for responsive behavior", "Consider using flex-direction: column for mobile view"],
        codeTemplate: `<!DOCTYPE html>
<html>
<head>
  <style>
    /* Your CSS here */
    
  </style>
</head>
<body>
  <!-- Your HTML here -->
  
</body>
</html>`,
      },
      {
        id: 2,
        question: "Implement a card layout with CSS Grid",
        instructions: "Create a responsive grid of cards that displays 3 columns on desktop and 1 column on mobile.",
        hints: ["Use grid-template-columns", "Consider using minmax() for flexible sizing"],
        codeTemplate: `<!DOCTYPE html>
<html>
<head>
  <style>
    .card-grid {
      /* Your grid styles here */
    }
    
    .card {
      /* Your card styles here */
    }
  </style>
</head>
<body>
  <div class="card-grid">
    <!-- Add your cards here -->
    
  </div>
</body>
</html>`,
      },
      {
        id: 3,
        question: "Create a CSS animation for a button hover effect",
        instructions: "Implement a smooth animation that changes the button's appearance when hovered.",
        hints: [
          "Use transition property for smooth effects",
          "Consider changing multiple properties like background, scale, or shadow",
        ],
        codeTemplate: `<!DOCTYPE html>
<html>
<head>
  <style>
    .animated-button {
      /* Your button styles here */
      
    }
    
    .animated-button:hover {
      /* Your hover styles here */
      
    }
  </style>
</head>
<body>
  <button class="animated-button">Hover Me</button>
</body>
</html>`,
      },
    ],
  },
  "js-exercise": {
    title: "JavaScript Coding Challenges",
    description: "Solve real-world coding challenges to strengthen your JavaScript skills.",
    questions: [
      {
        id: 1,
        question: "Implement a function to filter an array of objects",
        instructions: "Create a function that filters an array of user objects based on a minimum age requirement.",
        hints: ["Use the filter() method", "Compare the age property with the minimum requirement"],
        codeTemplate: `// Sample data
const users = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 17 },
  { id: 3, name: 'Charlie', age: 30 },
  { id: 4, name: 'David', age: 16 },
  { id: 5, name: 'Eve', age: 22 }
];

function filterAdultUsers(users, minAge) {
  // Your code here
  
}

// Test your function
const adultUsers = filterAdultUsers(users, 18);
console.log(adultUsers);`,
      },
      {
        id: 2,
        question: "Create a debounce function",
        instructions: "Implement a debounce utility that limits how often a function can be called.",
        hints: ["Use setTimeout and clearTimeout", "Return a new function that manages the timer"],
        codeTemplate: `function debounce(func, delay) {
  // Your code here
  
}

// Example usage
const handleSearch = (query) => {
  console.log('Searching for:', query);
};

const debouncedSearch = debounce(handleSearch, 300);

// Test with these calls
debouncedSearch('a');
debouncedSearch('ap');
debouncedSearch('app');
debouncedSearch('appl');
debouncedSearch('apple');`,
      },
      {
        id: 3,
        question: "Implement a simple DOM manipulation",
        instructions: "Write code to create a dynamic list where items can be added and removed.",
        hints: ["Use document.createElement for new elements", "Use appendChild and removeChild for DOM manipulation"],
        codeTemplate: `<!DOCTYPE html>
<html>
<head>
  <style>
    .list-item {
      padding: 8px;
      margin: 4px 0;
      background-color: #f1f1f1;
      display: flex;
      justify-content: space-between;
    }
    .remove-btn {
      cursor: pointer;
      color: red;
    }
  </style>
</head>
<body>
  <div>
    <input type="text" id="itemInput" placeholder="Enter item">
    <button id="addButton">Add Item</button>
  </div>
  <ul id="itemList"></ul>

  <script>
    // Your JavaScript code here
    
  </script>
</body>
</html>`,
      },
    ],
  },
  "python-exercise": {
    title: "Python Programming Exercises",
    description: "Practice exercises to strengthen your Python programming skills.",
    questions: [
      {
        id: 1,
        question: "Implement a function to find the most frequent element in a list",
        instructions: "Write a Python function that returns the most common element in a given list.",
        hints: ["Consider using the collections.Counter class", "You can also use a dictionary to count occurrences"],
        codeTemplate: `def most_frequent(numbers):
    # Your code here
    pass

# Test cases
print(most_frequent([1, 2, 3, 2, 4, 2, 5]))  # Should return 2
print(most_frequent(['a', 'b', 'c', 'a', 'd', 'a']))  # Should return 'a'
print(most_frequent([1, 1, 2, 2]))  # Should return either 1 or 2 (both appear twice)`,
      },
      {
        id: 2,
        question: "Create a function to check if a string is a palindrome",
        instructions:
          "Implement a function that determines if a given string is a palindrome (reads the same forwards and backwards).",
        hints: ["Consider removing spaces and converting to lowercase", "Compare the string with its reverse"],
        codeTemplate: `def is_palindrome(text):
    # Your code here
    pass

# Test cases
print(is_palindrome("racecar"))  # Should return True
print(is_palindrome("hello"))  # Should return False
print(is_palindrome("A man a plan a canal Panama"))  # Should return True (ignoring spaces and case)`,
      },
      {
        id: 3,
        question: "Implement a simple file reader and word counter",
        instructions: "Write a function that reads a text file and counts the occurrences of each word.",
        hints: ["Use the open() function to read the file", "Split the text into words and use a dictionary to count"],
        codeTemplate: `def count_words(filename):
    # Your code here
    pass

# Example usage (assuming you have a file named 'sample.txt')
# word_counts = count_words('sample.txt')
# print the 5 most common words
# print(sorted(word_counts.items(), key=lambda x: x[1], reverse=True)[:5])`,
      },
    ],
  },
}

// Additional resources data
const additionalResources = {
  webDevelopment: [
    {
      title: "MDN Web Docs",
      description: "Comprehensive documentation for web technologies including HTML, CSS, and JavaScript.",
      url: "https://developer.mozilla.org/",
      type: "documentation",
    },
    {
      title: "CSS Tricks",
      description: "Tips, tricks, and techniques on using CSS in modern web development.",
      url: "https://css-tricks.com/",
      type: "blog",
    },
    {
      title: "React Documentation",
      description: "Official documentation for React, a JavaScript library for building user interfaces.",
      url: "https://reactjs.org/docs/getting-started.html",
      type: "documentation",
    },
    {
      title: "Next.js Learn",
      description: "Interactive Next.js course that teaches the fundamentals through practical examples.",
      url: "https://nextjs.org/learn",
      type: "course",
    },
    {
      title: "JavaScript.info",
      description: "Modern JavaScript tutorial with simple explanations and practical examples.",
      url: "https://javascript.info/",
      type: "tutorial",
    },
  ],
  dataScience: [
    {
      title: "Python Data Science Handbook",
      description: "Comprehensive resource for data analysis with Python and its libraries.",
      url: "https://jakevdp.github.io/PythonDataScienceHandbook/",
      type: "book",
    },
    {
      title: "Kaggle",
      description: "Platform for data science competitions, datasets, and notebooks.",
      url: "https://www.kaggle.com/",
      type: "platform",
    },
    {
      title: "Pandas Documentation",
      description: "Official documentation for Pandas, a powerful data analysis library for Python.",
      url: "https://pandas.pydata.org/docs/",
      type: "documentation",
    },
    {
      title: "Matplotlib Gallery",
      description: "Gallery of visualizations created with Matplotlib, with source code.",
      url: "https://matplotlib.org/stable/gallery/index.html",
      type: "examples",
    },
    {
      title: "Seaborn Tutorial",
      description: "Tutorial for Seaborn, a statistical data visualization library based on Matplotlib.",
      url: "https://seaborn.pydata.org/tutorial.html",
      type: "tutorial",
    },
  ],
}

// Study materials data
const studyMaterials = {
  webDevelopment: {
    title: "Web Development Masterclass",
    progress: 65,
    modules: [
      {
        id: "module1",
        title: "HTML5 & CSS3 Fundamentals",
        completed: true,
        materials: [
          {
            id: "html-basics",
            title: "HTML5 Structure and Semantics",
            type: "pdf",
            size: "2.4 MB",
            locked: false,
            description:
              "Learn the fundamentals of HTML5 document structure, semantic elements, and best practices for creating accessible web pages.",
          },
          {
            id: "css-basics",
            title: "CSS3 Styling and Layout",
            type: "pdf",
            size: "3.1 MB",
            locked: false,
            description: "Master CSS3 selectors, box model, flexbox, grid, and responsive design techniques.",
          },
          {
            id: "html-css-video",
            title: "Building Your First Webpage",
            type: "video",
            duration: "45 min",
            locked: false,
            description: "Step-by-step tutorial on creating a responsive webpage from scratch using HTML5 and CSS3.",
          },
          {
            id: "html-css-exercise",
            title: "Practical Exercises: HTML & CSS",
            type: "exercise",
            questions: 15,
            locked: false,
            description: "Practice exercises to reinforce your understanding of HTML and CSS concepts.",
          },
        ],
      },
      {
        id: "module2",
        title: "JavaScript ES6+ Deep Dive",
        completed: true,
        materials: [
          {
            id: "js-basics",
            title: "JavaScript Fundamentals",
            type: "pdf",
            size: "4.2 MB",
            locked: false,
            description: "Comprehensive guide to JavaScript syntax, data types, functions, and control structures.",
          },
          {
            id: "es6-features",
            title: "ES6+ Features and Modern JavaScript",
            type: "pdf",
            size: "3.8 MB",
            locked: false,
            description: "Explore arrow functions, destructuring, spread/rest operators, classes, and modules.",
          },
          {
            id: "js-dom",
            title: "DOM Manipulation with JavaScript",
            type: "video",
            duration: "52 min",
            locked: false,
            description: "Learn how to interact with the Document Object Model to create dynamic web pages.",
          },
          {
            id: "js-exercise",
            title: "JavaScript Coding Challenges",
            type: "exercise",
            questions: 20,
            locked: false,
            description: "Solve real-world coding challenges to strengthen your JavaScript skills.",
          },
        ],
      },
      {
        id: "module3",
        title: "React Hooks & Context API",
        completed: false,
        materials: [
          {
            id: "react-intro",
            title: "Introduction to React",
            type: "pdf",
            size: "5.1 MB",
            locked: false,
            description: "Learn React fundamentals, component architecture, and JSX syntax.",
          },
          {
            id: "react-hooks",
            title: "React Hooks in Depth",
            type: "pdf",
            size: "4.7 MB",
            locked: false,
            description: "Master useState, useEffect, useContext, useReducer, and custom hooks.",
          },
          {
            id: "context-api",
            title: "State Management with Context API",
            type: "video",
            duration: "58 min",
            locked: false,
            description: "Learn how to manage global state in React applications using Context API.",
          },
          {
            id: "react-project",
            title: "Building a Todo App with React",
            type: "project",
            files: 8,
            locked: false,
            description: "Step-by-step guide to building a complete todo application with React hooks and Context API.",
          },
        ],
      },
      {
        id: "module4",
        title: "Next.js App Router",
        completed: false,
        materials: [
          {
            id: "nextjs-intro",
            title: "Next.js Fundamentals",
            type: "pdf",
            size: "6.3 MB",
            locked: true,
            description: "Introduction to Next.js, its benefits, and core concepts.",
          },
          {
            id: "app-router",
            title: "App Router Architecture",
            type: "pdf",
            size: "5.8 MB",
            locked: true,
            description: "Deep dive into Next.js App Router, file-based routing, and nested layouts.",
          },
          {
            id: "server-components",
            title: "React Server Components in Next.js",
            type: "video",
            duration: "64 min",
            locked: true,
            description: "Understanding the power of Server Components and how they work in Next.js.",
          },
          {
            id: "nextjs-project",
            title: "Building a Blog with Next.js",
            type: "project",
            files: 12,
            locked: true,
            description: "Comprehensive project to build a full-featured blog using Next.js App Router.",
          },
        ],
      },
    ],
  },
  dataScience: {
    title: "Data Science Essentials",
    progress: 40,
    modules: [
      {
        id: "ds-module1",
        title: "Introduction to Python",
        completed: true,
        materials: [
          {
            id: "python-basics",
            title: "Python Fundamentals",
            type: "pdf",
            size: "3.5 MB",
            locked: false,
            description: "Learn Python syntax, data types, control structures, and functions.",
          },
          {
            id: "python-advanced",
            title: "Advanced Python Concepts",
            type: "pdf",
            size: "4.2 MB",
            locked: false,
            description: "Explore list comprehensions, generators, decorators, and object-oriented programming.",
          },
          {
            id: "python-video",
            title: "Python for Data Science",
            type: "video",
            duration: "50 min",
            locked: false,
            description: "Introduction to using Python specifically for data science applications.",
          },
          {
            id: "python-exercise",
            title: "Python Programming Exercises",
            type: "exercise",
            questions: 18,
            locked: false,
            description: "Practice exercises to strengthen your Python programming skills.",
          },
        ],
      },
      {
        id: "ds-module2",
        title: "Data Manipulation with Pandas",
        completed: true,
        materials: [
          {
            id: "pandas-intro",
            title: "Introduction to Pandas",
            type: "pdf",
            size: "3.8 MB",
            locked: false,
            description: "Learn about Pandas DataFrames, Series, and basic operations.",
          },
          {
            id: "data-cleaning",
            title: "Data Cleaning and Preprocessing",
            type: "pdf",
            size: "4.5 MB",
            locked: false,
            description: "Techniques for handling missing data, outliers, and preparing datasets for analysis.",
          },
          {
            id: "pandas-video",
            title: "Data Analysis with Pandas",
            type: "video",
            duration: "55 min",
            locked: false,
            description: "Practical demonstration of data analysis workflows using Pandas.",
          },
          {
            id: "pandas-exercise",
            title: "Pandas Data Manipulation Exercises",
            type: "exercise",
            questions: 15,
            locked: false,
            description: "Hands-on exercises to practice data manipulation with real datasets.",
          },
        ],
      },
      {
        id: "ds-module3",
        title: "Data Visualization",
        completed: false,
        materials: [
          {
            id: "viz-principles",
            title: "Data Visualization Principles",
            type: "pdf",
            size: "3.2 MB",
            locked: false,
            description: "Learn the fundamentals of effective data visualization and best practices.",
          },
          {
            id: "matplotlib",
            title: "Plotting with Matplotlib",
            type: "pdf",
            size: "4.1 MB",
            locked: false,
            description: "Comprehensive guide to creating various types of plots with Matplotlib.",
          },
          {
            id: "seaborn",
            title: "Advanced Visualization with Seaborn",
            type: "video",
            duration: "48 min",
            locked: true,
            description: "Learn to create sophisticated statistical visualizations with Seaborn.",
          },
          {
            id: "viz-project",
            title: "Data Visualization Project",
            type: "project",
            files: 6,
            locked: true,
            description: "Create a dashboard to visualize and analyze a real-world dataset.",
          },
        ],
      },
    ],
  },
}

export default function StudyMaterialsContent() {
  const [selectedCourse, setSelectedCourse] = useState("webDevelopment")
  const [activeModule, setActiveModule] = useState(studyMaterials.webDevelopment.modules[0].id)
  const [isPdfViewerOpen, setIsPdfViewerOpen] = useState(false)
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false)
  const [isExerciseOpen, setIsExerciseOpen] = useState(false)
  const [isResourcesOpen, setIsResourcesOpen] = useState(false)
  const [selectedPdf, setSelectedPdf] = useState<{ id: string; title: string }>({ id: "", title: "" })
  const [selectedVideo, setSelectedVideo] = useState<{ id: string; title: string }>({ id: "", title: "" })
  const [selectedExercise, setSelectedExercise] = useState<{ id: string; title: string }>({ id: "", title: "" })
  const [activeAccordion, setActiveAccordion] = useState<string[]>([studyMaterials.webDevelopment.modules[0].id])
  const [currentExerciseQuestion, setCurrentExerciseQuestion] = useState(0)
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<number, string>>({})
  const [codeEditorValue, setCodeEditorValue] = useState("")

  const course = studyMaterials[selectedCourse as keyof typeof studyMaterials]
  const activeModuleData = course.modules.find((module) => module.id === activeModule)
  const currentResources = additionalResources[selectedCourse as keyof typeof additionalResources]

  const handleOpenPdf = (id: string, title: string) => {
    // Check if the PDF URL exists
    if (samplePdfUrls[id as keyof typeof samplePdfUrls]) {
      setSelectedPdf({ id, title })
      setIsPdfViewerOpen(true)
    } else {
      // Fallback to a default PDF if the specific one isn't found
      console.log(`PDF for ${id} not found, using fallback`)
      setSelectedPdf({ id: "default", title })
      setIsPdfViewerOpen(true)
    }
  }

  const handleOpenVideo = (id: string, title: string) => {
    // Check if the video URL exists
    if (sampleVideoUrls[id as keyof typeof sampleVideoUrls]) {
      setSelectedVideo({ id, title })
      setIsVideoPlayerOpen(true)
    } else {
      // Fallback to a default video if the specific one isn't found
      console.log(`Video for ${id} not found, using fallback`)
      setSelectedVideo({ id: "default", title })
      setIsVideoPlayerOpen(true)
    }
  }

  const handleOpenExercise = (id: string, title: string) => {
    setSelectedExercise({ id, title })
    setCurrentExerciseQuestion(0)

    // Initialize code editor with the template of the first question
    if (exercisesData[id as keyof typeof exercisesData]) {
      const firstQuestion = exercisesData[id as keyof typeof exercisesData].questions[0]
      setCodeEditorValue(firstQuestion.codeTemplate)
    }

    setIsExerciseOpen(true)
  }

  const handleOpenResources = () => {
    setIsResourcesOpen(true)
  }

  const handleNextQuestion = () => {
    // Save current answer
    setExerciseAnswers({
      ...exerciseAnswers,
      [currentExerciseQuestion]: codeEditorValue,
    })

    // Move to next question
    const nextQuestion = currentExerciseQuestion + 1
    const exerciseData = exercisesData[selectedExercise.id as keyof typeof exercisesData]

    if (exerciseData && nextQuestion < exerciseData.questions.length) {
      setCurrentExerciseQuestion(nextQuestion)

      // Set code editor value to either saved answer or template
      if (exerciseAnswers[nextQuestion]) {
        setCodeEditorValue(exerciseAnswers[nextQuestion])
      } else {
        setCodeEditorValue(exerciseData.questions[nextQuestion].codeTemplate)
      }
    }
  }

  const handlePrevQuestion = () => {
    // Save current answer
    setExerciseAnswers({
      ...exerciseAnswers,
      [currentExerciseQuestion]: codeEditorValue,
    })

    // Move to previous question
    const prevQuestion = currentExerciseQuestion - 1
    if (prevQuestion >= 0) {
      setCurrentExerciseQuestion(prevQuestion)

      // Set code editor value to either saved answer or template
      if (exerciseAnswers[prevQuestion]) {
        setCodeEditorValue(exerciseAnswers[prevQuestion])
      } else {
        const exerciseData = exercisesData[selectedExercise.id as keyof typeof exercisesData]
        if (exerciseData) {
          setCodeEditorValue(exerciseData.questions[prevQuestion].codeTemplate)
        }
      }
    }
  }

  const getMaterialIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-5 w-5 text-red-500" />
      case "video":
        return <Video className="h-5 w-5 text-purple-500" />
      case "exercise":
        return <BookOpen className="h-5 w-5 text-amber-500" />
      case "project":
        return <Code className="h-5 w-5 text-green-500" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  const getResourceIcon = (type: string) => {
    switch (type) {
      case "documentation":
        return <FileText className="h-5 w-5 text-blue-500" />
      case "blog":
        return <BookOpen className="h-5 w-5 text-green-500" />
      case "tutorial":
        return <Video className="h-5 w-5 text-purple-500" />
      case "course":
        return <BookMarked className="h-5 w-5 text-amber-500" />
      case "book":
        return <BookOpen className="h-5 w-5 text-red-500" />
      case "platform":
        return <ExternalLink className="h-5 w-5 text-blue-500" />
      case "examples":
        return <Code className="h-5 w-5 text-green-500" />
      default:
        return <Link className="h-5 w-5 text-gray-500" />
    }
  }

  const getCourseIcon = (course: string) => {
    switch (course) {
      case "webDevelopment":
        return <Code className="h-5 w-5" />
      case "dataScience":
        return <BarChart className="h-5 w-5" />
      case "design":
        return <Palette className="h-5 w-5" />
      case "marketing":
        return <Megaphone className="h-5 w-5" />
      default:
        return <BookMarked className="h-5 w-5" />
    }
  }

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <Card className="shadow-md border-gray-800 bg-gray-900">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
              <CardTitle className="flex items-center gap-2">
                <BookMarked className="h-5 w-5" />
                My Courses
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs
                defaultValue="webDevelopment"
                value={selectedCourse}
                onValueChange={setSelectedCourse}
                className="w-full"
              >
                <TabsList className="grid grid-cols-2 w-full rounded-none bg-gray-800">
                  <TabsTrigger
                    value="webDevelopment"
                    className="flex items-center gap-1 data-[state=active]:bg-gray-700"
                  >
                    <Code className="h-4 w-4" />
                    <span>Web Dev</span>
                  </TabsTrigger>
                  <TabsTrigger value="dataScience" className="flex items-center gap-1 data-[state=active]:bg-gray-700">
                    <BarChart className="h-4 w-4" />
                    <span>Data Science</span>
                  </TabsTrigger>
                </TabsList>

                {Object.entries(studyMaterials).map(([courseKey, courseData]) => (
                  <TabsContent key={courseKey} value={courseKey} className="m-0">
                    <div className="p-4 border-b border-gray-800">
                      <h3 className="font-medium flex items-center gap-2 text-white">
                        {getCourseIcon(courseKey)}
                        {courseData.title}
                      </h3>
                      <div className="mt-2">
                        <div className="flex justify-between text-sm mb-1 text-gray-400">
                          <span>Progress</span>
                          <span>{courseData.progress}%</span>
                        </div>
                        <Progress value={courseData.progress} className="h-2" />
                      </div>
                    </div>

                    <div className="p-0">
                      <Accordion
                        type="multiple"
                        value={activeAccordion}
                        onValueChange={setActiveAccordion}
                        className="w-full"
                      >
                        {courseData.modules.map((module) => (
                          <AccordionItem key={module.id} value={module.id} className="border-b border-gray-700">
                            <AccordionTrigger
                              className="px-4 py-3 hover:bg-gray-800 hover:no-underline"
                              onClick={() => setActiveModule(module.id)}
                            >
                              <div className="flex items-center gap-2 text-left">
                                <div
                                  className={`h-5 w-5 rounded-full flex items-center justify-center ${
                                    module.completed ? "bg-green-900/30 text-green-400" : "bg-blue-900/30 text-blue-400"
                                  }`}
                                >
                                  {module.completed ? (
                                    <CheckCircle className="h-3 w-3" />
                                  ) : (
                                    <Clock className="h-3 w-3" />
                                  )}
                                </div>
                                <span className="text-sm font-medium text-white">{module.title}</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 py-2 bg-gray-800">
                              <ul className="space-y-2">
                                {module.materials.map((material) => (
                                  <li
                                    key={material.id}
                                    className={`text-sm py-2 px-2 rounded hover:bg-gray-700 cursor-pointer flex items-center gap-2 ${
                                      material.locked ? "text-gray-500" : "text-gray-300"
                                    } transition-colors`}
                                    onClick={() => {
                                      if (!material.locked) {
                                        if (material.type === "pdf") {
                                          handleOpenPdf(material.id, material.title)
                                        } else if (material.type === "video") {
                                          handleOpenVideo(material.id, material.title)
                                        } else if (material.type === "exercise") {
                                          handleOpenExercise(material.id, material.title)
                                        }
                                      }
                                    }}
                                  >
                                    {getMaterialIcon(material.type)}
                                    <span>{material.title}</span>
                                    {material.locked ? (
                                      <Lock className="h-3 w-3 ml-auto" />
                                    ) : (
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-6 w-6 ml-auto text-blue-400 hover:text-blue-300 hover:bg-gray-700"
                                        onClick={(e) => {
                                          e.stopPropagation()
                                          if (material.type === "pdf") {
                                            handleOpenPdf(material.id, material.title)
                                          } else if (material.type === "video") {
                                            handleOpenVideo(material.id, material.title)
                                          } else if (material.type === "exercise") {
                                            handleOpenExercise(material.id, material.title)
                                          }
                                        }}
                                      >
                                        {material.type === "pdf" && <FileText className="h-3 w-3" />}
                                        {material.type === "video" && <Play className="h-3 w-3" />}
                                        {material.type === "exercise" && <BookOpen className="h-3 w-3" />}
                                        {material.type === "project" && <Code className="h-3 w-3" />}
                                      </Button>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          <Card className="shadow-md border-gray-700 bg-gray-900">
            <CardHeader className="bg-gradient-to-r from-blue-900 to-blue-800 text-white">
              <div className="flex justify-between items-center">
                <CardTitle className="flex items-center gap-2">
                  {activeModuleData && (
                    <>
                      <div className={`h-6 w-6 rounded-full flex items-center justify-center bg-white/20`}>
                        {activeModuleData.completed ? (
                          <CheckCircle className="h-4 w-4 text-white" />
                        ) : (
                          <Clock className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <span>{activeModuleData.title}</span>
                    </>
                  )}
                </CardTitle>
                <Badge variant="secondary" className="bg-white/20 text-white hover:bg-white/30">
                  {activeModuleData?.completed ? "Completed" : "In Progress"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              {activeModuleData && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activeModuleData.materials.map((material) => (
                      <Card
                        key={material.id}
                        className={`overflow-hidden hover:shadow-md transition-all bg-gray-800 border-gray-700 ${
                          material.locked ? "opacity-75" : ""
                        } ${!material.locked ? "hover:border-blue-500 hover:shadow-lg cursor-pointer" : ""}`}
                        onClick={() => {
                          if (!material.locked) {
                            if (material.type === "pdf") {
                              handleOpenPdf(material.id, material.title)
                            } else if (material.type === "video") {
                              handleOpenVideo(material.id, material.title)
                            } else if (material.type === "exercise") {
                              handleOpenExercise(material.id, material.title)
                            }
                          }
                        }}
                      >
                        <div className="p-5">
                          <div className="flex items-start gap-4">
                            <div
                              className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                                material.type === "pdf"
                                  ? "bg-red-900/30"
                                  : material.type === "video"
                                    ? "bg-purple-900/30"
                                    : material.type === "exercise"
                                      ? "bg-amber-900/30"
                                      : "bg-green-900/30"
                              }`}
                            >
                              {getMaterialIcon(material.type)}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h3 className="font-medium text-white">{material.title}</h3>
                                {material.locked ? (
                                  <Lock className="h-4 w-4 text-gray-500" />
                                ) : (
                                  <Unlock className="h-4 w-4 text-green-500" />
                                )}
                              </div>
                              <p className="text-sm text-gray-400 mt-1">
                                {material.type === "pdf" && `PDF Document • ${material.size}`}
                                {material.type === "video" && `Video Lesson • ${material.duration}`}
                                {material.type === "exercise" &&
                                  `Interactive Exercise${"questions" in material && material.questions ? ` • ${material.questions} questions` : ""}`}
                                {material.type === "project" &&
                                  `Practical Project${"files" in material && material.files ? ` • ${material.files} files` : ""}`}
                              </p>
                              <p className="text-sm text-gray-300 mt-3">{material.description}</p>
                              <div className="mt-4 flex justify-between items-center">
                                {material.locked ? (
                                  <Badge variant="outline" className="text-gray-400 border-gray-600">
                                    Complete previous modules to unlock
                                  </Badge>
                                ) : (
                                  <div className="flex items-center gap-1 text-yellow-500">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                      <Star key={star} className="h-3 w-3 fill-yellow-400" />
                                    ))}
                                    <span className="text-xs text-gray-400 ml-1">(24 ratings)</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="mt-4 pt-4 border-t border-gray-700 flex justify-between">
                            {material.type === "pdf" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-blue-400 border-gray-700 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors"
                                disabled={material.locked}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  if (!material.locked) {
                                    handleOpenPdf(material.id, material.title)
                                  }
                                }}
                              >
                                <FileText className="h-4 w-4 mr-1" />
                                View PDF
                              </Button>
                            )}
                            {material.type === "video" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-purple-400 border-gray-700 hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-colors"
                                disabled={material.locked}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  if (!material.locked) {
                                    handleOpenVideo(material.id, material.title)
                                  }
                                }}
                              >
                                <Play className="h-4 w-4 mr-1" />
                                Watch Video
                              </Button>
                            )}
                            {material.type === "exercise" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-amber-400 border-gray-700 hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-colors"
                                disabled={material.locked}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  if (!material.locked) {
                                    handleOpenExercise(material.id, material.title)
                                  }
                                }}
                              >
                                <BookOpen className="h-4 w-4 mr-1" />
                                Start Exercise
                              </Button>
                            )}
                            {material.type === "project" && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-green-400 border-gray-700 hover:bg-green-600 hover:text-white hover:border-green-600 transition-colors"
                                disabled={material.locked}
                              >
                                <Code className="h-4 w-4 mr-1" />
                                View Project
                              </Button>
                            )}

                            <Button
                              variant="ghost"
                              size="sm"
                              disabled={material.locked}
                              onClick={(e) => {
                                e.stopPropagation()
                                if (!material.locked) {
                                  if (material.type === "pdf") {
                                    handleOpenPdf(material.id, material.title)
                                  } else if (material.type === "video") {
                                    handleOpenVideo(material.id, material.title)
                                  } else if (material.type === "exercise") {
                                    handleOpenExercise(material.id, material.title)
                                  }
                                }
                              }}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>

                  {/* Additional Resources */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold mb-4 text-white">Additional Resources</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card
                        className="p-4 hover:shadow-md transition-all bg-gray-900 border-gray-700 cursor-pointer hover:border-blue-500"
                        onClick={handleOpenResources}
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-blue-900/30 flex items-center justify-center">
                            <ExternalLink className="h-5 w-5 text-blue-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white">External References</h4>
                            <p className="text-sm text-gray-400">Curated links to additional learning resources</p>
                          </div>
                        </div>
                      </Card>
                      <Card
                        className="p-4 hover:shadow-md transition-all bg-gray-900 border-gray-700 cursor-pointer hover:border-green-500"
                        onClick={handleOpenResources}
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-green-900/30 flex items-center justify-center">
                            <BookOpen className="h-5 w-5 text-green-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white">Practice Exercises</h4>
                            <p className="text-sm text-gray-400">Additional exercises to reinforce your learning</p>
                          </div>
                        </div>
                      </Card>
                      <Card
                        className="p-4 hover:shadow-md transition-all bg-gray-900 border-gray-700 cursor-pointer hover:border-purple-500"
                        onClick={handleOpenResources}
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-purple-900/30 flex items-center justify-center">
                            <Video className="h-5 w-5 text-purple-400" />
                          </div>
                          <div>
                            <h4 className="font-medium text-white">Video Tutorials</h4>
                            <p className="text-sm text-gray-400">Supplementary video content for visual learners</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* PDF Viewer Modal */}
      {isPdfViewerOpen && selectedPdf.id && (
        <PdfViewer
          isOpen={isPdfViewerOpen}
          onClose={() => setIsPdfViewerOpen(false)}
          title={selectedPdf.title}
          pdfUrl={samplePdfUrls[selectedPdf.id as keyof typeof samplePdfUrls]}
        />
      )}

      {/* Video Player Modal */}
      {isVideoPlayerOpen && selectedVideo.id && (
        <VideoPlayer
          isOpen={isVideoPlayerOpen}
          onClose={() => setIsVideoPlayerOpen(false)}
          title={selectedVideo.title}
          videoUrl={sampleVideoUrls[selectedVideo.id as keyof typeof sampleVideoUrls]}
        />
      )}

      {/* Exercise Modal */}
      <Dialog open={isExerciseOpen} onOpenChange={setIsExerciseOpen}>
        <DialogContent className="max-w-4xl h-[80vh] p-0 bg-gray-900 border-gray-800 text-white">
          <DialogHeader className="p-4 border-b border-gray-800 flex flex-row items-center justify-between">
            <DialogTitle className="text-xl font-semibold text-white">{selectedExercise.title}</DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsExerciseOpen(false)}
              className="text-gray-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </Button>
          </DialogHeader>

          <div className="flex-1 overflow-auto h-full p-6">
            {exercisesData[selectedExercise.id as keyof typeof exercisesData] && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-white">
                      Question {currentExerciseQuestion + 1} of{" "}
                      {exercisesData[selectedExercise.id as keyof typeof exercisesData].questions.length}
                    </h2>
                    <p className="text-gray-400">
                      {exercisesData[selectedExercise.id as keyof typeof exercisesData].description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handlePrevQuestion}
                      disabled={currentExerciseQuestion === 0}
                      className="border-gray-700 text-gray-300 hover:bg-gray-800"
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleNextQuestion}
                      disabled={
                        currentExerciseQuestion ===
                        exercisesData[selectedExercise.id as keyof typeof exercisesData].questions.length - 1
                      }
                      className="border-gray-700 text-gray-300 hover:bg-gray-800"
                    >
                      Next
                    </Button>
                  </div>
                </div>

                <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {
                      exercisesData[selectedExercise.id as keyof typeof exercisesData].questions[
                        currentExerciseQuestion
                      ].question
                    }
                  </h3>
                  <p className="text-gray-300 mb-4">
                    {
                      exercisesData[selectedExercise.id as keyof typeof exercisesData].questions[
                        currentExerciseQuestion
                      ].instructions
                    }
                  </p>

                  <div className="bg-gray-900 p-3 rounded-md mb-4 border border-gray-700">
                    <h4 className="text-sm font-medium text-gray-300 mb-2">Hints:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-400 space-y-1">
                      {exercisesData[selectedExercise.id as keyof typeof exercisesData].questions[
                        currentExerciseQuestion
                      ].hints.map((hint, index) => (
                        <li key={index}>{hint}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                  <div className="bg-gray-900 p-3 border-b border-gray-700 flex justify-between items-center">
                    <h4 className="text-sm font-medium text-white">Code Editor</h4>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 border-gray-700 text-gray-300 hover:bg-gray-800 whitespace-nowrap"
                      >
                        <Play className="h-3 w-3 mr-1" />
                        Run Code
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 border-gray-700 text-gray-300 hover:bg-gray-800 whitespace-nowrap"
                      >
                        <CheckSquare className="h-3 w-3 mr-1" />
                        Submit
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 h-[300px] overflow-auto bg-gray-950 text-gray-300 font-mono text-sm whitespace-pre">
                    <textarea
                      className="w-full h-full bg-transparent outline-none resize-none"
                      value={codeEditorValue}
                      onChange={(e) => setCodeEditorValue(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button
                    variant="outline"
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                    onClick={() => setIsExerciseOpen(false)}
                  >
                    Save & Exit
                  </Button>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      className="border-gray-700 text-gray-300 hover:bg-gray-800 whitespace-nowrap"
                      onClick={() => {
                        // Reset to template code
                        const template =
                          exercisesData[selectedExercise.id as keyof typeof exercisesData].questions[
                            currentExerciseQuestion
                          ].codeTemplate
                        setCodeEditorValue(template)
                      }}
                    >
                      Reset Code
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700 whitespace-nowrap">
                      <ArrowRight className="h-4 w-4 mr-1" />
                      Check Answer
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Additional Resources Modal */}
      <Dialog open={isResourcesOpen} onOpenChange={setIsResourcesOpen}>
        <DialogContent className="max-w-3xl bg-gray-900 border-gray-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">Additional Learning Resources</DialogTitle>
            <p className="text-gray-400">
              Curated resources to supplement your learning in{" "}
              {selectedCourse === "webDevelopment" ? "Web Development" : "Data Science"}
            </p>
          </DialogHeader>

          <div className="mt-4 space-y-4">
            {currentResources.map((resource, index) => (
              <Card key={index} className="bg-gray-800 border-gray-700 hover:border-blue-500 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-gray-700 flex items-center justify-center">
                      {getResourceIcon(resource.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-white flex items-center gap-2">
                        {resource.title}
                        <Badge variant="outline" className="ml-2 text-xs font-normal capitalize">
                          {resource.type}
                        </Badge>
                      </h3>
                      <p className="text-gray-400 mt-1">{resource.description}</p>
                      <div className="mt-4 flex justify-end">
                        <Button
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => {
                            window.open(resource.url, "_blank")
                          }}
                        >
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Visit Resource
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              className="border-gray-700 text-gray-300 hover:bg-gray-800"
              onClick={() => setIsResourcesOpen(false)}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
