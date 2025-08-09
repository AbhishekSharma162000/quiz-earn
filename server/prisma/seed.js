import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  const category = 'General Knowledge'

  const questions = [
    {
      category,
      question: 'What is the capital of France?',
      optionA: 'Berlin',
      optionB: 'Madrid',
      optionC: 'Paris',
      optionD: 'Rome',
      correct: 'C',
    },
    {
      category,
      question: 'Which planet is known as the Red Planet?',
      optionA: 'Earth',
      optionB: 'Mars',
      optionC: 'Jupiter',
      optionD: 'Venus',
      correct: 'B',
    },
    {
      category,
      question: 'Who wrote "Hamlet"?',
      optionA: 'Charles Dickens',
      optionB: 'Mark Twain',
      optionC: 'William Shakespeare',
      optionD: 'Leo Tolstoy',
      correct: 'C',
    },
    {
      category,
      question: 'What is the largest mammal?',
      optionA: 'Elephant',
      optionB: 'Blue Whale',
      optionC: 'Giraffe',
      optionD: 'Hippopotamus',
      correct: 'B',
    },
    {
      category,
      question: 'Which gas do plants absorb from the atmosphere?',
      optionA: 'Oxygen',
      optionB: 'Nitrogen',
      optionC: 'Carbon Dioxide',
      optionD: 'Helium',
      correct: 'C',
    },
    {
      category,
      question: 'How many continents are there on Earth?',
      optionA: '5',
      optionB: '6',
      optionC: '7',
      optionD: '8',
      correct: 'C',
    },
    {
      category,
      question: 'What is the boiling point of water?',
      optionA: '90°C',
      optionB: '100°C',
      optionC: '110°C',
      optionD: '120°C',
      correct: 'B',
    },
    {
      category,
      question: 'What is the smallest prime number?',
      optionA: '1',
      optionB: '2',
      optionC: '3',
      optionD: '5',
      correct: 'B',
    },
    {
      category,
      question: 'Which ocean is the largest?',
      optionA: 'Atlantic Ocean',
      optionB: 'Indian Ocean',
      optionC: 'Pacific Ocean',
      optionD: 'Arctic Ocean',
      correct: 'C',
    },
    {
      category,
      question: 'In which year did World War II end?',
      optionA: '1945',
      optionB: '1939',
      optionC: '1918',
      optionD: '1950',
      correct: 'A',
    },
  ]

  await prisma.question.createMany({
    data: questions
  })

  console.log('✅ Seed data inserted!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })