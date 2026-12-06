export interface SearchResult {
  title: string;
  description: string;
  path: string;
  category: string;
}

export const searchData: SearchResult[] = [
  // Home Page
  {
    title: "Home",
    description: "Parkinson's Park Guiseley - A treasured Landscape Park for everyone to enjoy wildlife, woodland walks, and the peaceful beauty of the Yorkshire countryside.",
    path: "/",
    category: "Main"
  },
  {
    title: "A Community Legacy",
    description: "Preserving the legacy. Enhancing the landscape. Parkinson's Park was gifted to the people of Guiseley in 1936 by F & A Parkinson Ltd.",
    path: "/",
    category: "Main"
  },

  // History Page
  {
    title: "Deep History",
    description: "1,000 years from Viking settlements to Victorian philanthropists. Discover Frank and Albert Parkinson's legacy, community decline, and FOPP's remarkable restoration journey.",
    path: "/history",
    category: "History"
  },
  {
    title: "Historical Timeline",
    description: "Explore 4,000 years of heritage from Bronze Age to present day. Interactive timeline showing the evolution of Parkinson's Park.",
    path: "/history",
    category: "History"
  },
  {
    title: "Field Names Tell Stories",
    description: "Ancient field names reveal the park's agricultural past, from medieval farming to Victorian land ownership.",
    path: "/history",
    category: "History"
  },
  {
    title: "Visionary Philanthropists",
    description: "Frank and Albert Parkinson's legacy of community service and the gift of Parkinson's Park to the people of Guiseley.",
    path: "/history",
    category: "History"
  },

  // Ecology Page
  {
    title: "Rich Ecology",
    description: "Eight distinct habitat zones from ancient woodland to wetland bog gardens, supporting diverse Yorkshire wildlife including rare red-list bird species.",
    path: "/ecology",
    category: "Nature"
  },
  {
    title: "Park Habitats",
    description: "Discover the diverse ecosystems including woodland, meadows, hedgerows, and wetlands that make Parkinson's Park a wildlife haven.",
    path: "/ecology",
    category: "Nature"
  },
  {
    title: "Wildlife and Biodiversity",
    description: "Home to numerous bird species, insects, and mammals. The park supports red-list species and diverse plant life.",
    path: "/ecology",
    category: "Nature"
  },

  // Geology Page
  {
    title: "Ancient Geology",
    description: "Discover 300 million years of geological history from tropical Pangaea to ice age glaciers. Explore the Pennine Millstone Grit and fossilized marine life.",
    path: "/geology",
    category: "Science"
  },
  {
    title: "Geological History",
    description: "From the Carboniferous period to the Ice Age, discover how Parkinson's Park's landscape was formed over millions of years.",
    path: "/geology",
    category: "Science"
  },
  {
    title: "The Guiseley Gap",
    description: "Learn about the unique geological formation carved by glaciers that created the distinctive landscape of the area.",
    path: "/geology",
    category: "Science"
  },
  {
    title: "Fossils and Rock Formations",
    description: "Explore ancient marine fossils including goniatites and the Millstone Grit that forms the foundation of the park.",
    path: "/geology",
    category: "Science"
  },

  // Events Page
  {
    title: "Events",
    description: "Park activities and community events throughout the year including Children's Gala, Heritage Open Days, and seasonal celebrations.",
    path: "/events",
    category: "Events"
  },
  {
    title: "Children's Gala",
    description: "Annual children's event with games, costumes, and themed activities for all ages.",
    path: "/events",
    category: "Events"
  },
  {
    title: "Heritage Open Days",
    description: "September heritage events reflecting on the park's history and shared community heritage.",
    path: "/events",
    category: "Events"
  },
  {
    title: "Lantern Parade",
    description: "Christmas Lantern Parade, Sunday 13th December 2026: meet at the park at 3:45pm and parade to Guiseley Cross for carols.",
    path: "/events#lantern-parade",
    category: "Events"
  },

  // Volunteer Page
  {
    title: "Get Involved",
    description: "Join the Friends of Parkinson's Park as a volunteer. Help maintain and improve this cherished community space.",
    path: "/volunteer",
    category: "Community"
  },
  {
    title: "Volunteer Roles",
    description: "General interest roles, bog garden lead, top copse lead, and community orchard lead positions available.",
    path: "/volunteer",
    category: "Community"
  },
  {
    title: "Work Groups",
    description: "Join our work groups for weeding, bulb planting, pruning, litter picking and other maintenance work.",
    path: "/volunteer",
    category: "Community"
  },

  // Location Page
  {
    title: "Find Us",
    description: "Parkinson's Park is located in Guiseley, West Yorkshire. Find directions, parking information, and access points.",
    path: "/location",
    category: "Visit"
  },
  {
    title: "Park Access",
    description: "Multiple entrances including Kelcliffe Lane, Netherfield Road, and Edison Fields. Wheelchair accessible paths available.",
    path: "/location",
    category: "Visit"
  },

  // Your Stories Page
  {
    title: "Your Stories",
    description: "Share and read community memories and stories about Parkinson's Park from the 1940s to present day.",
    path: "/your-stories",
    category: "Community"
  },
  {
    title: "Community Memories",
    description: "Personal accounts and stories from local residents about their experiences in Parkinson's Park over the decades.",
    path: "/your-stories",
    category: "Community"
  },

  // About Page
  {
    title: "About Us",
    description: "Friends of Parkinson's Park is a Community Interest Company dedicated to maintaining and improving the park for all.",
    path: "/about",
    category: "About"
  },
  {
    title: "Our Mission",
    description: "Ensuring a well-maintained public landscape park that honours its social, cultural and environmental heritage.",
    path: "/about",
    category: "About"
  },
  {
    title: "Governance",
    description: "Learn about park ownership, management structure, and the role of FOPP in maintaining Parkinson's Park.",
    path: "/governance",
    category: "Governance"
  },
  {
    title: "Park Bylaws",
    description: "Rules and regulations for using Parkinson's Park including information about dogs, events, and park conduct.",
    path: "/governance",
    category: "Governance"
  },
  {
    title: "CIC Reports",
    description: "Annual CIC34 reports submitted to Companies House detailing how FOPP has met its community interest purpose.",
    path: "/governance",
    category: "Governance"
  },
  {
    title: "AGM/EGM Minutes",
    description: "Archive of minutes from FOPP Annual General Meetings and Extraordinary General Meetings.",
    path: "/governance",
    category: "Governance"
  },
  {
    title: "Management Plan 2026",
    description: "The full Park Management Plan and its five supporting appendices, all available for download.",
    path: "/governance",
    category: "Governance"
  }
];
