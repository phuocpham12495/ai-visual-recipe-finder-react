# 07. Hướng Dẫn Kỹ Thuật (Senior Dev Mentorship)

Tài liệu này dùng để giới thiệu (on-board) các lập trình viên mới vào cấu trúc code của dự án. 

## 1. Điểm Vào (Entry Point) & Cây Component (React)

Tất cả bắt đầu từ `src/main.jsx`, nơi khởi tạo thư viện React `createRoot`. Chúng được bọc vào `<App />`.

`App.jsx` đại diện cho Router trung tâm:
```jsx
function App() {
  return (
    <Router>
       {/* Layout Navbar / Header */}
       <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/recipes/:id" element={<RecipeDetailPage />} />
       </Routes>
    </Router>
  )
}
```

Các Component con (trong `HomePage.jsx`):
1. `<ImageUploadComponent />`: Quản lý Drag & drop qua `useRef` và HTML `input type="file"`. Trả ra ảnh thông qua Callback `onFileSelect`.
2. `<IdentifiedIngredientsList />`: Component tĩnh, nhận mảng `props.ingredients` và map HTML ra danh sách thẻ tag.
3. `<RecipeSuggestionsList />`: Quản lý hiển thị Grid, map `<RecipeCard />` ở trong.
4. `<LoadingIndicator />`: Component hiển thị tiến trình đang tải dạng Spinner sinh động.
5. `<ErrorMessage />`: Component tĩnh để hiển thị thông báo lỗi thân thiện với người dùng.

## 2. Quản Lý State (State Management)
Chúng ta cố tình sử dụng `useState` thay vì các giải pháp phức tạp cho một Scope nhỏ:

Mẫu quản lý API thông qua Loading/Data/Error trong `HomePage.jsx`:
```javascript
  const [isLoading, setIsLoading] = useState(false);
  const [identifiedIngredients, setIdentifiedIngredients] = useState([]);
  const [error, setError] = useState('');

  const handleUpload = async () => {
    setIsLoading(true); // 1. Bật Trạng thái Loading
    setError('');       // 2. Clear lỗi cũ
    
    try {
      // 3. Gọi server Fetch Data
      const response = await axios.post(...); 
      setIdentifiedIngredients(response.data); // 4. Gán Data
    } catch (err) {
      setError(err.message); // 5. Nếu hỏng, gán state Lỗi
    } finally {
      setIsLoading(false); // 6. Chắc chắn tắt Loading ở cả try lẫn catch.
    }
  }
```

## 3. Kiến Trúc Backend và Tương Tác
Dự án sử dụng SQLite file (`recipes.db`). Trong `backend/database.js`, chúng minh hoạ việc kiểm tra nếu DB trống thì **tự động chèn (seed)** các dữ liệu món ăn cơ bản "Fried Eggs", "Tomato Soup",...

Node.js Backend sử dụng mô hình MVC tối giản:
- **Routes (`routes.js`)**: Điều phối yêu cầù từ User. Route `/upload-image` gọi Multer Midleware để trích xuất ảnh, sau đó...
- **Controller/Logic**: Chạy Gemini AI để text-out ra mảng nguyên liệu (`['egg','tomato']`).
- **Database Query**: Mapping Text từ AI vào SQLite qua hàm `JOIN` để đếm số lượng nguyên liệu (`match_count`):
```sql
SELECT r.id, r.name, r.image_url, COUNT(ri.ingredient_id) as match_count
FROM recipes r
JOIN recipe_ingredients ri ON r.id = ri.recipe_id
JOIN ingredients i ON ri.ingredient_id = i.id
WHERE LOWER(i.name) IN (?, ?)
GROUP BY r.id
ORDER BY match_count DESC
```
Đây là **thuật toán đối soát nguyên liệu mấu chốt** trong code backend của chúng ta. 
