export default function getMoodAdvice(mood) {
  if (mood >= 8) {
    return 'You’re feeling great! Keep up the positivity. 🌟';
  } else if (mood >= 5) {
    return 'You’re doing okay. A quick walk or deep breath might help! 🚶‍♂️🧘‍♀️';
  } else {
    return 'It’s okay to feel low. Try a breathing session or journal your thoughts. 💙';
  }
}
