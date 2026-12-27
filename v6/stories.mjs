// Summaries for the gallery and the three steps shown on each case study.
export const stories = {
  mitgo: {
    field: 'Ride sharing', tint: '#d5efff', stack: ['NestJS', 'gRPC', 'Redis'],
    summary: 'Matching riders with nearby drivers without assigning the same driver twice.',
    challenge: 'Two riders request a car at the same time. Both see the same nearby driver. Who gets the ride?',
    answer: 'I built the matching logic across seven services. A short reservation protects the driver while they confirm. If the request times out, another rider can try.',
    steps: ['A rider requests a trip', 'Check nearby drivers', 'Reserve one driver'],
  },
  aunest: {
    field: 'Investing', tint: '#ddf5df', stack: ['NestJS', 'Razorpay', 'PostgreSQL'],
    summary: 'Processing gold and fund purchases once, even when a payment alert repeats.',
    challenge: 'A payment succeeds, but the notification arrives twice. How do you keep one purchase from turning into two?',
    answer: 'I gave each payment a single transaction record. The backend checks the notification and the record together before it updates the investor’s holdings.',
    steps: ['Place an order', 'Verify the payment', 'Credit the holding once'],
  },
  'travel-buddy': {
    field: 'AI travel planner', tint: '#ede4ff', stack: ['Next.js', 'AI tools', 'NestJS'],
    summary: 'Planning trips with an AI assistant that checks real room prices and availability.',
    challenge: 'A traveler asks for a hotel this weekend. How does the assistant know which rooms are actually free?',
    answer: 'I connected the chat interface to the booking system. The assistant interprets the request, then the property database supplies the available rooms and prices.',
    steps: ['Describe a trip', 'Check live inventory', 'Choose a room'],
  },
  liftclub: {
    field: 'Scheduled rides', tint: '#ffedc6', stack: ['React', 'NestJS', 'TypeScript'],
    summary: 'Organizing recurring school rides that parents can adjust one day at a time.',
    challenge: 'A child has a holiday on Wednesday. How can a parent skip that ride while keeping the rest of the term booked?',
    answer: 'I separated the weekly schedule from individual trips. Parents can adjust a single date, and the system checks driver capacity and insurance before assignment.',
    steps: ['Set a weekly route', 'Generate daily trips', 'Track each pickup'],
  },
  netparts: {
    field: 'Auto parts', tint: '#dee9fb', stack: ['Next.js', 'PostgreSQL', 'WebSockets'],
    summary: 'Helping shoppers find parts that fit their exact vehicle and chat with a specialist.',
    challenge: 'A part fits one version of a car but fails on a different trim. How can shoppers tell before checkout?',
    answer: 'I mapped parts to vehicle details and indexed the combinations shoppers search for. When the match is unclear, a buyer can ask a specialist directly from the cart.',
    steps: ['Choose a vehicle', 'Filter matching parts', 'Confirm fit with a seller'],
  },
  reelflix: {
    field: 'Video streaming', tint: '#e5e5ff', stack: ['React', 'Redis', 'PostgreSQL'],
    summary: 'Unlocking short episodes with in-app coins while keeping wallet balances accurate.',
    challenge: 'A viewer taps twice on a slow connection. How do you make sure they only pay for an episode once?',
    answer: 'I built a wallet that records the coin deduction together with the unlock. The backend recognizes repeat requests and handles one balance change at a time.',
    steps: ['Top up a wallet', 'Choose an episode', 'Spend coins and play'],
  },
  dtep: {
    field: 'Port logistics', tint: '#d5f4ef', stack: ['TypeScript', 'React', 'NestJS'],
    summary: 'Tracking shipping containers through a busy port, from arrival to release.',
    challenge: 'A container moves between shifts. How can the next operator find it and see who moved it?',
    answer: 'I created a yard dashboard and recorded each move with the previous location, time and operator. Dispatchers can find the latest position and follow the full history.',
    steps: ['Register cargo', 'Assign a yard slot', 'Log each move'],
  },
  naibeau: {
    field: 'Salon bookings', tint: '#eee6ff', stack: ['React Native', 'NestJS', 'PostgreSQL'],
    summary: 'Keeping salon appointments available across mobile and web without double bookings.',
    challenge: 'Two customers select the same stylist and time. What happens if one abandons checkout?',
    answer: 'I added a temporary reservation that holds a slot during checkout. It expires automatically if payment stops, making that time available to another customer.',
    steps: ['Select a stylist', 'Hold a time slot', 'Confirm or release'],
  },
};
