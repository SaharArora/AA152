export interface Instructor {
  name: string;
  email: string;
  role: string;
  sections?: string;
}

export interface Week {
  number: number;
  title: string;
}

export interface Assignment {
  name: string;
  percentage: number;
  description?: string;
}

export interface Reading {
  title: string;
  author: string;
}

export interface CourseData {
  code: string;
  title: string;
  semester: string;
  university: string;
  meetingTime: string;
  location: string;
  description: string;
  instructors: Instructor[];
  schedule: Week[];
  assignments: Assignment[];
  readings: Reading[];
}

export const courseData: CourseData = {
  code: "AAS 152",
  title: "Asian American Literary and Popular Culture: Race, Fantasy, Futures",
  semester: "Fall 2025",
  university: "University of Wisconsin-Madison",
  meetingTime: "MW 12:05-12:55 PM",
  location: "Ingraham Hall",
  description: "How does fantasy project both desires and anxieties surrounding Asian Americans? This course explores the ways in which fantasy is a conduit of political meaning as race circulates within Asian American literature, popular culture, and media. Beginning with the processes of stereotyping that fix racial classifications, we will move to contemporary creative works that invoke race as performance.",
  instructors: [
    {
      name: "Professor Leslie Bow",
      email: "lbow@wisc.edu",
      role: "Course Instructor"
    },
    {
      name: "Gloria Pham",
      email: "gpham2@wisc.edu",
      role: "Teaching Assistant",
      sections: "Friday sections: 306, 307, 308, 309"
    },
    {
      name: "Cherise Fung",
      email: "cfung5@wisc.edu",
      role: "Teaching Assistant",
      sections: "Thursday sections: 302, 303, 304, 305"
    }
  ],
  schedule: [
    { number: 1, title: "Course Overview: Asian Americans and the Racial Imaginary" },
    { number: 2, title: "History and Content of Asian Stereotyping: Yellow Peril/Model Minority" },
    { number: 3, title: "Learning and Unlearning Group Bias: Structures of Racial Stereotyping" },
    { number: 4, title: "Eating the Other: Food Colonialism" },
    { number: 5, title: "Having a (racial) Type?" },
    { number: 6, title: "Orientalism and Racial Fantasy" },
    { number: 8, title: "Mukokuseki and the Soft Power of Asian Popular Cultures" },
    { number: 10, title: "Speculative Racial Meaning" },
    { number: 12, title: "Dystopian Asian Futures: Ling Ma's Severance" },
    { number: 14, title: "Fantasy Refugeeism" }
  ],
  assignments: [
    { name: "In-class Reading Journal", percentage: 10 },
    { name: "Extended Journal Entry", percentage: 10, description: "750 words" },
    { name: "Midterm 1", percentage: 20 },
    { name: "Midterm 2", percentage: 20 },
    { name: "Final Creative Project with Creator's Statement", percentage: 20 },
    { name: "Attendance & Participation", percentage: 20 }
  ],
  readings: [
    { title: "M. Butterfly", author: "David Henry Hwang" },
    { title: "Shortcomings", author: "Adrian Tomine" },
    { title: "Severance", author: "Ling Ma" },
    { title: "The Arrival", author: "Shaun Tan" },
    { title: "Course Reader", author: "various articles" }
  ]
};
