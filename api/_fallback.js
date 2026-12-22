const wave = (target, copies, ads, chats, taunt) => ({
  target, mission: `Catch ${target}!`, copies, ads, chats, taunt,
});

const WAVES = [
  wave('project_FINAL.pdf',
    ['project_final_v2.pdf', 'project_FINAL(1).pdf', 'projet_FINAL.pdf', 'project_FlNAL.pdf', 'project_FINAL.pdf.exe', 'old_project_FINAL.pdf'],
    ['YOU WON A LAPTOP!', 'Free pizza 2 min away', '99% off sneakers', 'Your RAM is sad', 'Click to get 20/20', 'Hot memes near you'],
    ['Group: who did Q3??', 'Mom: call me', 'Sami: u up?', 'Group: 99+ messages', 'Lina sent a voice note', 'Class moved?? lol'],
    'Five tabs? Cute. Here are fifty.'),
  wave('exam_schedule.pdf',
    ['exam_schedule_OLD.pdf', 'exam_shedule.pdf', 'exam_schedule(3).pdf', 'exam_schedule_fake.pdf', 'exam_memes.pdf', 'examschedule.zip'],
    ['Sleep is for losers', 'Win a free phone', 'Download more time', 'Hat sale ends NOW', 'Your PC has 37 feelings', 'Free grades, no study'],
    ['Group: exam is today??', 'Yanis: send notes', 'Mom: did you eat?', 'Prof typing...', 'Group: nvm', 'Amel: LOOK AT THIS'],
    'Studying? Look, a shiny popup!'),
  wave('internship_cv.pdf',
    ['internship_cv_v7.pdf', 'intership_cv.pdf', 'internship_cv_REAL.pdf', 'internship_CV(2).pdf', 'cat_cv.pdf', 'internship_cv.pdf.exe'],
    ['CEO job, no skills!', 'Earn 9999 a day', 'Your CV is crying', 'Free mouse inside', 'Update 1 of 847', 'Claim your prize'],
    ['Group: party tonight', 'Dad: wifi password?', 'Riad: help pls', 'Group: 214 messages', 'Unknown: hello dear', 'Nour: urgent!!!'],
    'The deadline says hi.'),
];

export const randomFallback = () => WAVES[Math.floor(Math.random() * WAVES.length)];
