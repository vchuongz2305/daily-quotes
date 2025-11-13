# 📱 Daily Quotes - React Native với Expo

Ứng dụng danh ngôn hàng ngày được xây dựng bằng React Native và Expo.

**✨ Hỗ trợ cả Web và Mobile!**

## 🚀 Cài đặt và chạy

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Chạy ứng dụng

```bash
# Khởi động Expo (chọn platform sau)
npm start

# Chạy trên Web (trình duyệt)
npm run web

# Chạy trên Android
npm run android

# Chạy trên iOS
npm run ios
```

### 3. Xem ứng dụng

#### Trên Web:
```bash
npm run web
```
Ứng dụng sẽ mở trên trình duyệt tại `http://localhost:8081`

#### Trên Mobile (Android/iOS):
1. Cài đặt **Expo Go** trên điện thoại:
   - [Android - Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)
   - [iOS - App Store](https://apps.apple.com/app/expo-go/id982107779)

2. Chạy `npm start` và quét QR code

3. Ứng dụng sẽ tự động mở trên điện thoại!

## 📋 Tính năng

- ✅ Hiển thị danh ngôn ngẫu nhiên
- ✅ Nút "Quote mới" để đổi quote
- ✅ Đánh dấu yêu thích (❤️)
- ✅ Màn hình yêu thích hiển thị tất cả quotes đã lưu
- ✅ Lưu trữ dữ liệu với AsyncStorage
- ✅ Giao diện đẹp với gradient và animation
- ✅ Bottom tab navigation

## 🛠️ Công nghệ

- **React Native** - Framework mobile
- **Expo** - Development platform
- **React Navigation** - Navigation
- **AsyncStorage** - Lưu trữ dữ liệu
- **Expo Linear Gradient** - Gradient background

## 📁 Cấu trúc

```
daily-quotes-native/
├── App.js                 # Entry point với navigation
├── screens/
│   ├── MainScreen.jsx     # Màn hình chính
│   └── FavoritesScreen.jsx # Màn hình yêu thích
├── components/
│   └── QuoteCard.jsx      # Component hiển thị quote
├── data/
│   └── quotes.js          # Dữ liệu danh ngôn
├── utils/
│   └── storage.js         # Utilities cho AsyncStorage
└── app.json               # Cấu hình Expo
```

## 📱 Build APK/IPA

### Android APK

```bash
# Cài đặt EAS CLI
npm install -g eas-cli

# Đăng nhập Expo
eas login

# Build APK
eas build --platform android --profile preview
```

### iOS IPA (chỉ trên Mac)

```bash
eas build --platform ios --profile preview
```

## 🎨 Giao diện

- Gradient background động (hồng → đỏ → xanh)
- Card với shadow và border radius
- Animation mượt mà khi chuyển quote
- Bottom tab navigation với emoji icons

## 📝 Lưu ý

- Dữ liệu yêu thích được lưu bằng AsyncStorage
- Ứng dụng hoạt động offline
- Responsive trên mọi kích thước màn hình

