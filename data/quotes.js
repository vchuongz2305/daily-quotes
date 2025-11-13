// Danh sách danh ngôn
export const quotes = [
  {
    id: 1,
    text: "Cuộc sống là một hành trình, không phải đích đến.",
    author: "Ralph Waldo Emerson"
  },
  {
    id: 2,
    text: "Thành công là khả năng đi từ thất bại này sang thất bại khác mà không mất đi nhiệt huyết.",
    author: "Winston Churchill"
  },
  {
    id: 3,
    text: "Cách duy nhất để làm tốt công việc là yêu thích những gì bạn làm.",
    author: "Steve Jobs"
  },
  {
    id: 4,
    text: "Hãy là chính mình; tất cả những người khác đã được lấy rồi.",
    author: "Oscar Wilde"
  },
  {
    id: 5,
    text: "Tương lai thuộc về những người tin vào vẻ đẹp của những giấc mơ của họ.",
    author: "Eleanor Roosevelt"
  },
  {
    id: 6,
    text: "Đừng đếm những gì bạn đã mất, hãy quý trọng những gì bạn đang có và lên kế hoạch cho những gì bạn sẽ đạt được.",
    author: "Khuyết danh"
  },
  {
    id: 7,
    text: "Học hỏi là kho báu sẽ theo chủ nhân của nó đến mọi nơi.",
    author: "Tục ngữ Trung Quốc"
  },
  {
    id: 8,
    text: "Thời gian là thứ quý giá nhất mà chúng ta có.",
    author: "Bill Gates"
  },
  {
    id: 9,
    text: "Nếu bạn muốn nâng cao mình, hãy nâng cao người khác.",
    author: "Booker T. Washington"
  },
  {
    id: 10,
    text: "Thành công không phải là cuối cùng, thất bại không phải là chết người: đó là lòng can đảm để tiếp tục mới quan trọng.",
    author: "Winston Churchill"
  },
  {
    id: 11,
    text: "Hãy sống như thể bạn sẽ chết vào ngày mai. Hãy học như thể bạn sẽ sống mãi mãi.",
    author: "Mahatma Gandhi"
  },
  {
    id: 12,
    text: "Điều quan trọng không phải là bạn đã đi được bao xa, mà là bạn đã đi đúng hướng chưa.",
    author: "Khuyết danh"
  },
  {
    id: 13,
    text: "Hạnh phúc không phải là có tất cả những gì bạn muốn, mà là muốn tất cả những gì bạn có.",
    author: "Khuyết danh"
  },
  {
    id: 14,
    text: "Thất bại là cơ hội để bắt đầu lại một cách thông minh hơn.",
    author: "Henry Ford"
  },
  {
    id: 15,
    text: "Bạn không thể thay đổi hướng gió, nhưng bạn có thể điều chỉnh cánh buồm để đến đích.",
    author: "Jimmy Dean"
  },
  {
    id: 16,
    text: "Đừng sợ từ bỏ điều tốt để theo đuổi điều tuyệt vời.",
    author: "John D. Rockefeller"
  },
  {
    id: 17,
    text: "Thành công là tổng của những nỗ lực nhỏ được lặp lại ngày qua ngày.",
    author: "Robert Collier"
  },
  {
    id: 18,
    text: "Người thành công luôn tìm cơ hội để giúp đỡ người khác. Người không thành công luôn hỏi: 'Tôi được gì?'",
    author: "Brian Tracy"
  },
  {
    id: 19,
    text: "Hãy làm những gì bạn có thể, với những gì bạn có, ở nơi bạn đang đứng.",
    author: "Theodore Roosevelt"
  },
  {
    id: 20,
    text: "Cuộc sống không phải là tìm kiếm chính mình. Cuộc sống là tạo ra chính mình.",
    author: "George Bernard Shaw"
  },
  {
    id: 21,
    text: "Đừng để ai đó nói với bạn rằng bạn không thể làm điều gì đó. Nếu bạn có ước mơ, hãy bảo vệ nó.",
    author: "Will Smith"
  },
  {
    id: 22,
    text: "Thành công không phải là chìa khóa của hạnh phúc. Hạnh phúc là chìa khóa của thành công.",
    author: "Albert Schweitzer"
  },
  {
    id: 23,
    text: "Hãy nhớ rằng bạn là duy nhất, giống như mọi người khác.",
    author: "Margaret Mead"
  },
  {
    id: 24,
    text: "Cuộc sống giống như đi xe đạp. Để giữ thăng bằng, bạn phải tiếp tục di chuyển.",
    author: "Albert Einstein"
  },
  {
    id: 25,
    text: "Hãy sống mỗi ngày như thể đó là ngày cuối cùng của bạn.",
    author: "Steve Jobs"
  }
];

// Hàm lấy quote ngẫu nhiên
export const getRandomQuote = () => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
};

