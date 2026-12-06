import React from 'react';
import { Leaf, Mountain, BookOpen } from 'lucide-react';
import { ParkEvent, VolunteerRole, Feature } from './types';
import guiseleyCarnivalImage from './src/assets/images/guiseley-carnival.jpg';
import childrensGalaImage from './src/assets/images/childrens-gala.jpg';
import lanternParadeImage from './src/assets/images/lantern-parade.jpg';

export const MOCK_EVENTS: ParkEvent[] = [
  {
    id: '1',
    title: 'Working Party January',
    date: '2026-01-24',
    time: '24th January',
    description: 'Hillside Entrance improvements. Various tidy up and planting activities.',
    type: 'volunteer',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Working Party March',
    date: '2026-03-28',
    time: '28th March',
    description: 'Great British Spring Clean. Litter picking and making the Park look perfect as we go into Spring.',
    type: 'volunteer',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Annual General Meeting',
    date: '2026-04-29',
    time: '29th April',
    description: 'Annual General Meeting. To present the Friends of Parkinson\'s Park status and to gather feedback from the community.',
    type: 'workshop',
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Guiseley Carnival',
    date: '2026-06-28',
    time: '28th June',
    description: 'Come and find our stall at the Guiseley Carnival where you will be able to chat to us and learn more about the Park and what the Friends of Parkinson\'s Park do.',
    type: 'family',
    imageUrl: guiseleyCarnivalImage
  },
  {
    id: '5',
    title: 'Working Party July',
    date: '2026-07-12',
    time: 'July',
    description: 'Top Copse improvements. Pathway definitions, woodchip spreading, insect hotel maintenance.',
    type: 'volunteer',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '6',
    title: "Children's Gala",
    date: '2026-09-06',
    time: '6th September',
    description: 'All the fun of the themed annual Summer fare with stalls, entertainment, face painting and more.',
    type: 'family',
    imageUrl: childrensGalaImage
  },
  {
    id: '7',
    title: 'Working Party November',
    date: '2026-11-08',
    time: 'November',
    description: 'The Orchard. Pruning the trees to ensure they are well maintained. Strimming and getting the area looking really nice.',
    type: 'volunteer',
    imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '8',
    title: 'Advent Trees & Lights',
    date: '2026-12-01',
    time: 'December',
    description: 'Throughout December our Celebration tree will be adorned with Christmas decorations. The entrances will light up with Christmas cheer.',
    type: 'family',
    imageUrl: 'https://images.unsplash.com/photo-1512389142860-9c449e58a543?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '9',
    title: 'Christmas Lantern Parade',
    date: '2026-12-13',
    time: 'Sunday 13th December, from 3:45pm',
    description: 'Bring a lantern and parade with us from the park down to Guiseley Cross for carols with the band and children\'s choir — a magical, Christmassy start to the festive season.',
    type: 'family',
    imageUrl: lanternParadeImage
  }
];

export interface ProgrammeItem {
  time?: string;
  item: string;
}

/** Details for the 2026 Christmas Lantern Parade, shared by the Home and Events pages. */
export const LANTERN_PARADE = {
  eventId: '9',
  date: '2026-12-13',
  dateLabel: 'Sunday 13th December 2026',
  programme: [
    { time: '3:45 pm', item: 'Meet at the park' },
    { time: '4:00 pm', item: 'Klaxon announcement and the parade starts' },
    { time: '4:00 – 4:15 pm', item: 'Parade down to Guiseley Cross' },
    { time: '4:30 pm', item: 'Opening and initial address by Rev David Pickett, Vicar of St Oswald\'s Church' },
    { item: 'Band and carols, with the children\'s choir singing' },
    { item: 'Blessing' },
    { time: '5:15 pm', item: 'Close' },
  ] as ProgrammeItem[],
  routeNotes: [
    'The parade will come down local streets between 4:00 and 4:30pm on its way to Guiseley.',
    'Live on the route? Decorating your house and garden makes it even more festive, as some residents have done in previous years.',
    'If you have a drive, please park your car on it during the parade to help keep everyone safe.',
    'There may be a short delay to traffic as we pass. Thank you for your patience.',
    'Can\'t join us? Give us a wave as we go by!',
  ],
  contactEmail: 'parkinsonspark@gmail.com',
};

export const VOLUNTEER_ROLES: VolunteerRole[] = [
  {
    title: 'General Interest',
    description: 'A General Interest role to help with work groups where we carry out routine maintenances such as weeding, bulb planting, pruning, litter picking and other similar work.',
    commitment: 'Flexible'
  },
  {
    title: 'Events Director',
    description: 'Ensure events are planned, coordinated and executed safely and in line with Friends goals and purpose.',
    commitment: 'Flexible'
  },
  {
    title: 'Publicity, Marketing and Facebook',
    description: 'Publicise key events like the Children\'s Gala and the Lantern Parade. Manage the Facebook account and ensure there is a regular stream of posts detailing the day to day and week to week activities in the Park.',
    commitment: 'Flexible'
  },
  {
    title: 'Projects Director',
    description: 'Oversight of the Park improvement plan. Coordinating key improvement projects and initiatives. Ensure work is carried out in line with budgets and goals.',
    commitment: 'Flexible'
  }
];

export const FEATURES: Feature[] = [
  {
    icon: <BookOpen className="w-6 h-6 text-emerald-600" />,
    title: "Deep History",
    description: "1,000 years from Viking settlements to Victorian philanthropists. Discover Frank and Albert Parkinson's legacy, community decline, and FOPP's remarkable restoration journey.",
    link: "/history"
  },
  {
    icon: <Leaf className="w-6 h-6 text-emerald-600" />,
    title: "Rich Ecology",
    description: "Eight distinct habitat zones from ancient woodland to wetland bog gardens, supporting diverse Yorkshire wildlife including rare red-list bird species.",
    link: "/ecology"
  },
  {
    icon: <Mountain className="w-6 h-6 text-emerald-600" />,
    title: "Ancient Geology",
    description: "Discover 300 million years of geological history from tropical Pangaea to ice age glaciers. Explore the Pennine Millstone Grit, fossilized marine life, and the forces that carved the Guiseley Gap.",
    link: "/geology"
  }
];