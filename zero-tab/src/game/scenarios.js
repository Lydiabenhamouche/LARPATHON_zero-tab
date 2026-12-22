// All names, sites and news here are made up.
// truth: 'correct' | 'irrelevant' | 'fake'
export const waves = [
  {
    title: 'Send the final proposal',
    goal: 'Find the latest APPROVED version in Files.',
    severity: 'High', reward: 200, deadline: 30,
    from: { app: 'chat', name: 'Boss Bea', text: 'I need the approved proposal ASAP! It is in your files.' },
    items: [
      { app: 'files', name: 'Proposal_FINAL_v2_APPROVED.pdf', kind: 'PDF', owner: 'Bea', date: 'Today 09:10', state: 'Approved', truth: 'correct' },
      { app: 'files', name: 'Proposal_FINAL.docx', kind: 'Word', owner: 'Bea', date: 'Monday', state: 'Draft', truth: 'irrelevant' },
      { app: 'files', name: 'Budget.xlsx', kind: 'Spreadsheet', owner: 'Sam', date: 'Last week', state: 'In review', truth: 'irrelevant' },
      { app: 'mail', name: 'Lunch menu', sender: 'Cafeteria', address: 'food@pixelco.example', text: 'Soup of the day: tomato.', truth: 'irrelevant' },
    ],
  },
  {
    title: 'Confirm your order',
    goal: 'Send the REAL order confirmation from Mail.',
    severity: 'Critical', reward: 350, deadline: 25,
    from: { app: 'chat', name: 'Sam', text: 'Did our chair order go through? Send me the real confirmation. We buy from shop.example.' },
    items: [
      { app: 'mail', name: 'Your order #4821 is confirmed', sender: 'Comfy Shop', address: 'orders@shop.example', text: 'Thanks! 2 chairs will arrive on Friday.', truth: 'correct' },
      { app: 'mail', name: 'URGENT: confirm your order NOW', sender: 'Comfy Shop', address: 'orders@sh0p-pay.example', text: 'Type your card number in 5 minutes or lose everything!!!', truth: 'fake' },
      { app: 'mail', name: 'Order #3990 delivered', sender: 'Comfy Shop', address: 'orders@shop.example', text: 'Your desk lamp was delivered last month.', truth: 'irrelevant' },
      { app: 'files', name: 'Chair_photos.zip', kind: 'Archive', owner: 'Sam', date: 'Today', state: 'Shared', truth: 'irrelevant' },
    ],
  },
  {
    title: 'Is the office closed?',
    goal: 'Find the OFFICIAL announcement in Web.',
    severity: 'Medium', reward: 100, deadline: 40,
    from: { app: 'chat', name: 'Lina', text: 'Is Pixel Town office closed tomorrow? Send me the official news. The town site is pixeltown.example.' },
    items: [
      { app: 'web', name: 'Offices stay open tomorrow', site: 'Pixel Town Hall', url: 'pixeltown.example/news', author: 'Town press team', date: 'Today', text: 'All offices open at the usual time tomorrow.', truth: 'correct' },
      { app: 'web', name: 'SHOCK: all offices closed forever?!', site: 'Pixel Town Hal1', url: 'pixeltown-news.click.example', author: 'admin', date: 'No date', text: 'Sources say nobody should ever work again. Share now!', truth: 'fake' },
      { app: 'web', name: 'Office closed for painting', site: 'Pixel Town Hall', url: 'pixeltown.example/archive', author: 'Town press team', date: '2 years ago', text: 'The office will close for one day for painting.', truth: 'irrelevant' },
    ],
  },
  {
    title: 'What time is lunch?',
    goal: 'Send the NEWEST lunch message from Chat.',
    severity: 'Low', reward: 50, deadline: 45,
    from: { app: 'mail', name: 'Team Lead', text: 'What time is the team lunch? Send me the newest message about it.' },
    items: [
      { app: 'chat', name: 'Omar', text: 'Update: team lunch moved to 13:00!', date: 'Just now', truth: 'correct' },
      { app: 'chat', name: 'Maya', text: 'Team lunch is at 12:00.', date: 'Yesterday', truth: 'irrelevant' },
      { app: 'chat', name: 'Unknown', text: 'Free lunch! Log in at lunch-prize.example', date: 'Just now', truth: 'fake' },
    ],
  },
]

export const ads = [
  { icon: 'gift', title: 'YOU WON A MEGA PHONE!', text: 'Claim in 10 seconds!', button: 'CLAIM NOW', truth: 'fake' },
  { icon: 'pizza', title: '2 PIZZAS FOR 1!!', text: 'Today only. Probably.', button: 'YUM, SHOW ME', truth: 'irrelevant' },
  { icon: 'cat', title: 'This cat knows ONE trick', text: 'Bosses hate number 7.', button: 'SEE THE TRICK', truth: 'irrelevant' },
  { icon: 'gem', title: 'FREE DIAMONDS', text: 'Just type your password!', button: 'GET DIAMONDS', truth: 'fake' },
]
