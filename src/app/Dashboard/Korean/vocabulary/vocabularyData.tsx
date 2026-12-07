
export type VocabularyWord = {
  id: string;
  english: string;
  korean: string;
  romanization: string;
  imageUrl: string | number;
};

export type VocabularyCategory = {
  id: string;
  title: string;
  emoji: string;
  description: string;
  color: string;
  words: VocabularyWord[];
};

export const vocabularyCategories: VocabularyCategory[] = [
  {
    id: 'fruits',
    title: 'Fruits',
    emoji: '🍎',
    description: 'Learn the names of fruits',
    color: '#FFE8E8',
    words: [
      { id: 'apple', english: 'Apple', korean: '사과', romanization: 'sagwa', imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700' },
      { id: 'banana', english: 'Banana', korean: '바나나', romanization: 'banana', imageUrl: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=700' },
      { id: 'orange', english: 'Orange', korean: '오렌지', romanization: 'orenji', imageUrl: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=700' },
      { id: 'grapes', english: 'Grapes', korean: '포도', romanization: 'podo', imageUrl: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=700' },
      { id: 'mango', english: 'Mango', korean: '망고', romanization: 'manggo', imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=700' },
      { id: 'watermelon', english: 'Watermelon', korean: '수박', romanization: 'subak', imageUrl: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?w=700' },
      { id: 'strawberry', english: 'Strawberry', korean: '딸기', romanization: 'ttalgi', imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=700' },
      { id: 'pineapple', english: 'Pineapple', korean: '파인애플', romanization: 'painaepeul', imageUrl: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=700' },
      { id: 'pear', english: 'Pear', korean: '배', romanization: 'bae', imageUrl: 'https://images.unsplash.com/photo-1514756331096-242fdeb70d4a?w=700' },
      { id: 'peach', english: 'Peach', korean: '복숭아', romanization: 'boksunga', imageUrl: 'https://images.unsplash.com/photo-1629828874514-c1e5103c5a9b?w=700' },
    ],
  },
  {
    id: 'colors',
    title: 'Colors',
    emoji: '🎨',
    description: 'Discover different colors',
    color: '#EDE8FF',
    words: [
      { id: 'red', english: 'Red', korean: '빨간색', romanization: 'ppalgansaek', imageUrl: 'https://placehold.co/700x700/FF0000/FFFFFF.png?text=RED' },
      { id: 'blue', english: 'Blue', korean: '파란색', romanization: 'paransaek', imageUrl: 'https://placehold.co/700x700/0000FF/FFFFFF.png?text=BLUE' },
      { id: 'yellow', english: 'Yellow', korean: '노란색', romanization: 'noransaek', imageUrl: 'https://placehold.co/700x700/FFD700/000000.png?text=YELLOW' },
      { id: 'green', english: 'Green', korean: '초록색', romanization: 'choroksaek', imageUrl: 'https://placehold.co/700x700/008000/FFFFFF.png?text=GREEN' },
      { id: 'black', english: 'Black', korean: '검은색', romanization: 'geomeunsaek', imageUrl: 'https://placehold.co/700x700/000000/FFFFFF.png?text=BLACK' },
      { id: 'white', english: 'White', korean: '흰색', romanization: 'huinsaek', imageUrl: 'https://placehold.co/700x700/FFFFFF/000000.png?text=WHITE' },
      { id: 'pink', english: 'Pink', korean: '분홍색', romanization: 'bunhongsaek', imageUrl: 'https://placehold.co/700x700/FFC0CB/000000.png?text=PINK' },
      { id: 'purple', english: 'Purple', korean: '보라색', romanization: 'borasaek', imageUrl: 'https://placehold.co/700x700/800080/FFFFFF.png?text=PURPLE' },
      { id: 'orange-color', english: 'Orange', korean: '주황색', romanization: 'juhwangsaek', imageUrl: 'https://placehold.co/700x700/FFA500/000000.png?text=ORANGE' },
      { id: 'brown', english: 'Brown', korean: '갈색', romanization: 'galsaek', imageUrl: 'https://placehold.co/700x700/8B4513/FFFFFF.png?text=BROWN' },
    ],
  },
  {
    id: 'hobbies',
    title: 'Hobbies',
    emoji: '🎯',
    description: 'Talk about your hobbies',
    color: '#FFF0D9',
    words: [
      { id: 'reading', english: 'Reading', korean: '독서', romanization: 'dokseo', imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700' },
      { id: 'swimming', english: 'Swimming', korean: '수영', romanization: 'suyeong', imageUrl: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=700' },
      { id: 'drawing', english: 'Drawing', korean: '그림 그리기', romanization: 'geurim geurigi', imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700' },
      { id: 'dancing', english: 'Dancing', korean: '춤추기', romanization: 'chumchugi', imageUrl: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=700' },
      { id: 'singing', english: 'Singing', korean: '노래하기', romanization: 'noraehagi', imageUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=700' },
      { id: 'cooking', english: 'Cooking', korean: '요리하기', romanization: 'yorihagi', imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=700' },
      { id: 'painting', english: 'Painting', korean: '그림 그리기', romanization: 'geurim geurigi', imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700' },
      { id: 'gardening', english: 'Gardening', korean: '정원 가꾸기', romanization: 'jeongwon gakkugi', imageUrl: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700' },
      { id: 'photography', english: 'Photography', korean: '사진 찍기', romanization: 'sajin jjikgi', imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700' },
      { id: 'cycling', english: 'Cycling', korean: '자전거 타기', romanization: 'jajeongeo tagi', imageUrl: 'https://images.unsplash.com/photo-1544191696-15693072b2e4?w=700' },
    ],
  },
  {
    id: 'animals',
    title: 'Animals',
    emoji: '🐾',
    description: 'Meet different animals',
    color: '#E2F5EB',
    words: [
      { id: 'cat', english: 'Cat', korean: '고양이', romanization: 'goyangi', imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=700' },
      { id: 'dog', english: 'Dog', korean: '강아지', romanization: 'gangaji', imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=700' },
      { id: 'rabbit', english: 'Rabbit', korean: '토끼', romanization: 'tokki', imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=700' },
      { id: 'bird', english: 'Bird', korean: '새', romanization: 'sae', imageUrl: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=700' },
      { id: 'lion', english: 'Lion', korean: '사자', romanization: 'saja', imageUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=700' },
      { id: 'tiger', english: 'Tiger', korean: '호랑이', romanization: 'horangi', imageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=700' },
      { id: 'elephant', english: 'Elephant', korean: '코끼리', romanization: 'kokkiri', imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=700' },
      { id: 'monkey', english: 'Monkey', korean: '원숭이', romanization: 'wonsungi', imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=700' },
      { id: 'horse', english: 'Horse', korean: '말', romanization: 'mal', imageUrl: 'https://images.unsplash.com/photo-1534307677607-7e7e4f5f7b9b?w=700' },
      { id: 'cow', english: 'Cow', korean: '소', romanization: 'so', imageUrl: 'https://images.unsplash.com/photo-牛?w=700' },
    ],
  },
];
