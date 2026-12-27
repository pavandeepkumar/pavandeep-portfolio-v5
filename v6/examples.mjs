// Illustrative scenarios. The three values in each state correspond to the three workflow steps.
export const examples = {
  aunest: {
    action: 'Send a duplicate alert',
    before: ['₹1,000 order', '1 payment alert', '₹1,000 credited'],
    after: ['Same ₹1,000 order', '2 alerts · 1 payment ID', 'Still ₹1,000 credited'],
    result: 'The payment ID already appears in the ledger. The second alert adds ₹0.'
  },
  mitgo: {
    action: 'Add a second rider',
    before: ['1 rider', '1 nearby driver', '1 reservation'],
    after: ['2 riders', '1 nearby driver', '1 reserved · 1 waiting'],
    result: 'The first rider holds the reservation. The second rider waits for an available driver.'
  },
  'travel-buddy': {
    action: 'Book the last room',
    before: ['A weekend stay', '1 room available', '1 option shown'],
    after: ['Same weekend', '0 rooms available', 'No room offered'],
    result: 'The hotel is full. The assistant checks inventory before it offers a room.'
  },
  liftclub: {
    action: 'Skip Wednesday',
    before: ['Monday to Friday', '5 scheduled rides', '5 pickups'],
    after: ['Same weekly route', 'Wednesday skipped', '4 pickups'],
    result: 'Only Wednesday changes. The regular five-day schedule returns next week.'
  },
  netparts: {
    action: 'Change the car model',
    before: ['Car model A', '2 matching filters', 'Fit confirmed'],
    after: ['Car model B', '1 matching filter', 'Fit checked again'],
    result: 'The catalog narrows the choices to the new model. A specialist can confirm the fit in chat.'
  },
  reelflix: {
    action: 'Tap unlock twice',
    before: ['10 coins', 'Episode 1 · 3 coins', '7 coins left'],
    after: ['10 coins to start', '2 taps · 1 episode', 'Still 7 coins left'],
    result: 'Both taps request the same episode. The wallet records one deduction of three coins.'
  },
  dtep: {
    action: 'Move the container',
    before: ['Container 42', 'Yard A · slot 7', '1 recorded move'],
    after: ['Container 42', 'Yard B · slot 3', '2 recorded moves'],
    result: 'The new location is current. The record still shows the previous slot and who moved the container.'
  },
  naibeau: {
    action: 'Abandon checkout',
    before: ['One stylist', '10:30 slot held', 'Awaiting payment'],
    after: ['Same stylist', 'Hold expired', '10:30 available'],
    result: 'The temporary hold expires without payment. Another customer can now book the slot.'
  }
};
