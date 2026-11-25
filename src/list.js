
const list = [

    {
        "id": 1,
        "name": "Handwriting Recognition",
        "description": "This project inspired me to learn more about machine learning principles. I enjoyed trying analyzing the data in order to get better results. For this project the goal was to capture images that would be able to accurately show the user the number that is displayed on a piece of paper. The system could do the following:",
        "bullets": [
            "Image Capturing: The system integrated a Raspberry Pi camera that was used to capture images on a piece of paper.",
			"Image Analysis: Using python, machine learning is used to pinpoint the most important parts of the images to help determine what number is written in the image.",
			"Data Vizualization: After determining what the number in the image is, the number is displayed on the Raspberry Pi Sensehat."
        ],
        "media": 'handwriting.png',
        "skills":[
            "Python",
			"Pandas", 
			"Keras",
			"Machine Learning"
        ],
        "Improvements":[
            "Continue training the model."
        ]
    },
    {
        "id": 2,
        "name": "Smart Parking Garage",
        "description": "One of the requirements for my degree program was completing a senior design project that combined everything that I learned in from the program throughout the years. For two semesters, I worked in a group of four individuals where we created a system that could be implemented into present-day parking garages. We realized  that modern day parking garages, especially college parking garages, needed an upgrade. With our system we tried to prevent drivers from going to a parking garage and not being able to find adequate parking when needed.",
        "bullets": ["Data Collection: Using a series of sensors, cameras, pir sensors, and rfid, the system was able to detect when a car entered/exited a garage to determine the amount of cars and if there was essential parking. The data was sent to a raspberry pi, which then sent the data to AWS.",
        "Database Management: Data sent to AWS was used to determine if users had authorization to use the garage. ",
        "Machine Learning: Using the data collected, a machine learning model determined how many vehicles would be in the garage at a given time. "],
        "media": "data.jpg",
        "skills":[
            "Python",
            "AWS",
            "Machine Learning",
            "Hardware Design"

        ],
        "Improvements":[
            "No improvements at this time"
        ]
    },
    {
        "id": 3,
        "name": "Sleep Tracker",
        "description": "In a team of three, we developed a device aimed at monitoring a user's sleep patterns. Our approach involved monitoring the user's heart rate to determine if it fell below a specific threshold.",
        "bullets":[
            "Data Collection: We set up a Raspberry Pi as a continuous data publisher, sending information to the broker without interruption. ",
            "Network Communication: We established a network using server and client configurations to create a system consisting of publishers, subscribers, and a broker. To transmit heart rate data to the broker, we utilized a Beaglebone Black. The broker not only collected this data but also awaited instructions from the subscribers.",
            "Interface Design: Using Microsoft Visual Studio, we designed an interface that allowed subscribers to interact with the broker."
        ],
        "media": "waterfall.png",
        "skills":["C#, Python", "MQTT", "Raspberry Pi", "Beaglebone Black"],
        "Improvements":[
            "The acutal design of the system could be improved. The device consisted of wires and the heart rate sensor which caused the data collection to be unreliable at times.",
            "The system could have had a more consistent interface. The interface was not user friendly and could have been improved to be more visually appealing.",
        ]
    },
    {
        "id": 4,
        "name": "Blind Detection",
        "description": "This project is an Ultrasonic Sensor System endowed with the capability to scan a range of 180 degrees for the detection of obstacles. The core functionalities and features of this system encompass:",
        "bullets":["Continuous Range Detection: The system is equipped with an ultrasonic sensor that operates constantly to measure distances within its field of view.",
                "Joystick Control: The scan angle of the ultrasonic sensor is manipulated by a joystick module. This joystick control mechanism enables users to finely adjust the scanning direction within the specified angular range.",
                "Proximity Alert: Ensuring safety and awareness, the system employs a buzzer that triggers warning tones whenever it detects an object positioned within a proximity of less than 10 cm. This alert system helps prevent collisions and provides real-time feedback to the user.",
                "Distance Visualization: Simultaneously, a seven-segment display serves as a visual indicator of an obstacle's proximity."],
        "media": "detection_1.jpg",
        "skills":[
            "Microcontroller Programming: Arduino",
            "Circuit Design"
        ],
        "Improvements":[
            "No improvements at this time."
        ]
    },
    {
        "id": 5,
        "name": "Personal Website",
        "description": "One of my favorite projects was building a personal website to showcase my work and skills. Not only do I have the chance to display my projects, but I also get to learn and develop my skills in regards to web development. This project also pushes me to analyze the projects that I have completed to improve my future work.",
        "bullets":[],
        "media": "website.png",
        "skills":[
            "Javascript",
            "React"
        ],
        "Improvements":[
            "Recently changed the website to include React to the website. However, I still need to work on making the site more responsive.",
            "Add more of the projects that I have done and improve the overall design."
        ]
    },
    {
        "id": 6,
        "name": "IMDB Movie Ratings",
        "description": "Recently, I watched someone online play a higher or lower game where they were given the choice of two movies and had to guess which one had the higher rating. I believed with the skills that I have,  I could make something similar, so I picked up the challenge. For this project, I mostly focused on web scraping. The result was a simple website that allows users to play the game and see the results.",
        "bullets":[],
        "media": "imdb.png",
        "skills":[
            "Python",
            "Selenium",
            "Pandas",
            "Tkinter",
            "Flask"
        ],
        "Improvements":[
            "Can update the user interface to be more visually appealing.",
            "Can add more features to the game.",
            
        ], 
        "Link": "https://idmb-game.onrender.com"
    },
    /* {
        "id": 7,
        "name": projects[6].name,
        "description": "Description 1",
        "bullets":[],
        "media": "language_learning.png",
        "skills":[
            "Javascript",
            "Skill 2"
        ],
        "Improvements":[
            "Add vocabulary to the quiz. ",
            "Improvement 2"
        ]
    }, */
    {
        "id": 7,
        "name": "Library Website",
        "bullets":[],
        "description": "This project uses SQL queries to access a database of books. Users can click on each book link to see book logs that I made. If they have read the book as well, they can comment on the post. Users can also sign up and log in to see there own library of books where they can also add books to the database and add their own book logs.",
        "media": "books.jpg",
        "skills":[
            "Python",
            "SQL",
            "Flask", 
            "Bootstrap"
        ],
        "Improvements":[
            "Add images to each book added to the database using an API. ",
            "Make some interface changes to make the website easier to use."
        ],
        "Link": "https://library-mcuo.onrender.com"
    },
    /* {
        "id": 9,
        "name": projects[8].name,
        "description": "Description 1",
        "bullets":[],
        "media": "pomodoro_1.png",
        "skills":[
            "Skill 1",
            "Skill 2"
        ],
        "Improvements":[
            "Improvement 1",
            "Improvement 2"
        ]
    }, */
    {
        "id": 8,
        "name": "Olympics Data Tracking",
        "description": "I have always loved the olympics growing up. Every four years I would be amazed by the athletes who prove hard work and dedication can lead to one achieving their dreams. I wanted to create a project that combines my love for the games and my love for coding while also learning new skills. This project involved the following: ",
        "bullets":["Web scraping using selenium: From the official Olympics website, I scraped data about the games and the medal count for each country. ",
            "Use pandas to clean and analyze the data.",
        ],
        "media": "olympics.png",
        "skills":[
            "Flask",
            "Pandas", 
            "Matplotlib",
            "Selenium"

        ],
        "Improvements":[
            "Eventually will transfer the project to Tableau.",
            "Improve the interface.", 
            "Use Tableau to analyze the results of each game."
        ], 
        "Link": "https://olympics-iszt.onrender.com"
    },/*
    {
        "id": 9,
        "name": projects[8].name,
        "description": "Using Spotify API's, I created a simple website that displays one of my favorite artist's, Stray Kids, discography. Once a user is logged in with their Spotify credentials, the user can see all of their albums. Clicking on one of the album names would then take the user to a list of the songs from said album. ",
        "bullets":[],
        "media": "strays.png",
        "skills":[
            "Javascript",
            "Node.js",
            "APIs"
        ],
        "Improvements":[
            "Updating the web interface. ",
            "Add more functionalities, such as a recommendation system"
        ],
        "Link": "https://strays.onrender.com"
    }, 
    {
        "id": 10,
        "name": projects[9].name,
        "description": "Currently working on a website for my family's tart business that I help with every year. I thought it would be a good idea to have a central place for customers to see the different types of tarts that are available and have the ability to purchase. Using the available Paypal API's, I am building components that give users the ability to add, modify, and remove items from the cart, and send payments.  ",
        "bullets":[],
        "media": "paypal.png",
        "skills":[
            "Javascript",
            "Node.js",
            "APIs",
            "React"
        ],
        "Improvements":[
            "Updating the web interface. ",
            "Update with actual images of the tarts that are sold.",
            "Test to see if payments can be processed"
        ]
    }/* , 
    {
        "id": 11,
        "name": projects[10].name,
        "description": "Currently working on a blog website that is being built using React.js. This project is a work in progress that follows my journey to learn more about the React library. Gradually the project will continue to be updated so if the blog happens to be down, my apologies. Below are the functionalities of the blog:   ",
        "bullets":['All posts are viewable on the homepage by the blog title and author. To see the entire posts viewers can click on the respective link.',
            'The posts can be sorted by creation date or when the post was updated. Users can also filter posts by the author name.',
            'Users have the ability to create posts by signing up and logging in to their respective accounts. Passwords are encrypted and housed in a MongoDB database.'

        ],
        "media": "web.png",
        "skills":[
            "Javascript",
            "Express.js",
            "APIs",
            "React.js",
            "MongoDB"
        ],
        "Improvements":[
            "Updating the web interface. ",
            "Replacing the test posts with real posts."
        ],
        "Link":"https://mos-frontend-w7q5cgnjvq-ue.a.run.app/"
    } */
  /*  {
        "id": 9,
        "name": "Ecommerce Website",
        "description": " In Progress",
        "bullets":[
        ],
        "media": "",
        "skills":[

        ],
        "Improvements":[
        ], 
        "Link": "https://olympics-iszt.onrender.com"
    }, */
    {
        "id": 9,
        "name": "Hurricane Data Dashboard",
        "description": "Through this project, I wanted to highlight a significant"+
        "period in my life when I experienced two major hurricanes back to back in 2017."+
        " Inspired by these events, I used historical data to create different visualizations in Tableau of the major storms"+
        "that occurred in that year in the Atlantic. The visualizations included information on the following:",
        "bullets":["Hurricane Tracking Map: A geographic visualization"+
            " that shows the paths of all of the hurricanes in the Atlantic in 2017. ",
            "Category 5 Hurricane Path Comparison: A side-by-side comparison of the paths of two category five storms, Irma and Maria.",
            "Wind Speed and Pressure Analysis: Comparison of of the wind strength and pressure of both storms each day which demonstrated intensity over time."
        ],
        "media": "hurricane.png",
        "skills":[
            "Tableau"

        ],
        "Improvements":[
            "Expand the project by using a more extensive dataset that"+
            "has mor information about each hurricane."
        ], 
        "Link": "https://public.tableau.com/app/profile/monae.edmead/viz/Storms_17947150429040/Hurricanesin2017Dashboard"
    }
]

export default list