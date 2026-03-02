import React from 'react'
import Page1 from './components/Page1/Page1'

const CardItems = [
  {
    id: 1,
    label: "Satisfied",
    image: "https://plus.unsplash.com/premium_photo-1661584030947-e66f3259c8c4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    description: "Prime customers who are happy with the current product and service."
  },
  {
    id: 2,
    label: "Undeserved",
    image: "https://plus.unsplash.com/premium_photo-1661611571181-404957cab9ba?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    description: "Customers who didn’t get the expected value or service."
  },
  {
    id: 3,
    label: "Underblanked",
    image: "https://plus.unsplash.com/premium_photo-1661526758846-1b45ddb59d6d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    description: "Customers whose needs were partially met and left wanting more."
  },
  {
    id: 4,
    label: "Overachiever",
    image: "https://plus.unsplash.com/premium_photo-1661437899806-007ec48071c5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    description: "Customers who exceeded expectations and engaged actively."
  },
  {
    id: 5,
    label: "Neutral",
    image: "https://plus.unsplash.com/premium_photo-1661693510611-b7bfd13c10c2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0",
    description: "Customers who have a neutral stance and average satisfaction."
  }
];

const App = () => {
  return <Page1 items={CardItems} />
}

export default App

