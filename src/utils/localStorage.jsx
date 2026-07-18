
const  employees = [
    
  
    {
      "id": 1,
      "firstName": "Rahul",
      "name": "Rahul Sharma",
      "email": "r@r.com",
      "password": "password123",
      "taskNumbers": {
        "active": 2,
        "newTask": 1,
        "completed": 1,
        "failed": 0
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Fix Login Bug",
          "taskDescription": "Resolve authentication issue in login module.",
          "taskDate": "2026-05-18",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Update Dashboard UI",
          "taskDescription": "Improve dashboard responsiveness and layout.",
          "taskDate": "2026-05-10",
          "category": "UI/UX"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "API Integration",
          "taskDescription": "Connect frontend with employee API.",
          "taskDate": "2026-05-20",
          "category": "Backend"
        }
      ]
    },
    {
      "id": 2,
      "firstName": "Priya",
      "name": "Priya Verma",
      "email": "priya.verma@example.com",
      "password": "password123",
      "taskNumbers": {
        "active": 2,
        "newTask": 1,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Design Landing Page",
          "taskDescription": "Create modern landing page for product.",
          "taskDate": "2026-05-19",
          "category": "Design"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Optimize Images",
          "taskDescription": "Compress website images for faster loading.",
          "taskDate": "2026-05-11",
          "category": "Performance"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Email Template",
          "taskDescription": "Create responsive email newsletter template.",
          "taskDate": "2026-05-08",
          "category": "Marketing"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "Client Meeting Notes",
          "taskDescription": "Prepare notes from client discussion.",
          "taskDate": "2026-05-17",
          "category": "Management"
        }
      ]
    },
    {
      "id": 3,
      "firstName": "Amit",
      "name": "Amit Singh",
      "email": "amit.singh@example.com",
      "password": "password123",
      "taskNumbers": {
        "active": 3,
        "newTask": 2,
        "completed": 1,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Database Backup",
          "taskDescription": "Create weekly backup of production database.",
          "taskDate": "2026-05-18",
          "category": "Database"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Server Monitoring",
          "taskDescription": "Monitor server uptime and logs.",
          "taskDate": "2026-05-12",
          "category": "DevOps"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "Bug Testing",
          "taskDescription": "Test newly fixed issues in application.",
          "taskDate": "2026-05-21",
          "category": "Testing"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Deploy Update",
          "taskDescription": "Deploy latest build to staging server.",
          "taskDate": "2026-05-09",
          "category": "Deployment"
        },
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Security Audit",
          "taskDescription": "Check vulnerabilities in backend APIs.",
          "taskDate": "2026-05-25",
          "category": "Security"
        }
      ]
    },
    {
      "id": 4,
      "firstName": "Neha",
      "name": "Neha Patel",
      "email": "neha.patel@example.com",
      "password": "password123",
      "taskNumbers": {
        "active": 2,
        "newTask": 1,
        "completed": 1,
        "failed": 0
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Write Documentation",
          "taskDescription": "Prepare API documentation for developers.",
          "taskDate": "2026-05-20",
          "category": "Documentation"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Content Review",
          "taskDescription": "Review website content for errors.",
          "taskDate": "2026-05-13",
          "category": "Content"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "SEO Optimization",
          "taskDescription": "Improve SEO ranking for landing pages.",
          "taskDate": "2026-05-23",
          "category": "SEO"
        }
      ]
    },
    {
      "id": 5,
      "firstName": "Karan",
      "name": "Karan Gupta",
      "email": "karan.gupta@example.com",
      "password": "password123",
      "taskNumbers": {
        "active": 3,
        "newTask": 2,
        "completed": 2,
        "failed": 1
      },
      "tasks": [
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Create Reports",
          "taskDescription": "Generate monthly sales analytics report.",
          "taskDate": "2026-05-18",
          "category": "Analytics"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Fix CSS Issues",
          "taskDescription": "Resolve alignment issues on mobile devices.",
          "taskDate": "2026-05-07",
          "category": "Frontend"
        },
        {
          "active": false,
          "newTask": false,
          "completed": false,
          "failed": true,
          "taskTitle": "Payment Gateway Setup",
          "taskDescription": "Integrate Razorpay payment gateway.",
          "taskDate": "2026-05-06",
          "category": "Integration"
        },
        {
          "active": true,
          "newTask": false,
          "completed": false,
          "failed": false,
          "taskTitle": "Team Meeting",
          "taskDescription": "Attend sprint planning meeting.",
          "taskDate": "2026-05-17",
          "category": "Management"
        },
        {
          "active": true,
          "newTask": true,
          "completed": false,
          "failed": false,
          "taskTitle": "Code Refactoring",
          "taskDescription": "Refactor old React components.",
          "taskDate": "2026-05-22",
          "category": "Development"
        },
        {
          "active": false,
          "newTask": false,
          "completed": true,
          "failed": false,
          "taskTitle": "Unit Testing",
          "taskDescription": "Write unit tests for auth module.",
          "taskDate": "2026-05-14",
          "category": "Testing"
        }
      ]
    }
  ]
  const admin =  {
    "id": 101,
    "name": "Admin User",
    "email": "admin@example.com",
    "password": "password123"
  }

  export const setLocalStorage = ()=>{
    localStorage.setItem('empolyees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
  }

  export const getLocalStorage = ()=>{
    const empolyees = JSON.parse(localStorage.getItem('employees'))
     const admin = JSON.parse(localStorage.getItem('admin'))
           return {employees,admin}
  }