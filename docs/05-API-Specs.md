# 05. Tài Liệu API (OpenAPI 3.0 Specs)

Dự án cung cấp 2 RESTful API chính phục vụ cho Frontend.

```yaml
openapi: 3.0.0
info:
  title: AI Visual Recipe Finder API
  version: 1.0.0
  description: API phục vụ chức năng tải ảnh nhận diện thành phần và tìm kiếm công thức món ăn.
servers:
  - url: http://localhost:3001/api
    description: Development Server

paths:
  /upload-image:
    post:
      summary: Upload ảnh nguyên liệu và nhận về danh sách nguyên liệu và công thức.
      tags:
        - Image Processing
      requestBody:
        required: true
        content:
          multipart/form-data:
            schema:
              type: object
              properties:
                image:
                  type: string
                  format: binary
                  description: File ảnh tải lên (JPG, PNG, WEBP). Giới hạn 5MB.
      responses:
        '200':
          description: Phân tích hình ảnh thành công
          content:
            application/json:
              schema:
                type: object
                properties:
                  success:
                    type: boolean
                    example: true
                  identifiedIngredients:
                    type: array
                    items:
                      type: string
                    example: ["egg", "tomato"]
                  suggestedRecipes:
                    type: array
                    items:
                      $ref: '#/components/schemas/RecipeSummary'
        '400':
          description: Request không hợp lệ (Không có ảnh, định dạng sai).
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/ErrorResponse'
        '500':
          description: Lỗi máy chủ (Chưa gắn GEMINI_API_KEY hoặc lỗi DB).

  /recipes/{id}:
    get:
      summary: Lấy chi tiết một công thức cụ thể.
      tags:
        - Recipes
      parameters:
        - in: path
          name: id
          required: true
          schema:
            type: string
          description: ID của công thức. VD: 'R1'
      responses:
        '200':
          description: Trả về chi tiết công thức.
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/RecipeDetail'
        '404':
          description: Không tìm thấy công thức với ID tương ứng.

components:
  schemas:
    RecipeSummary:
      type: object
      properties:
        id:
          type: string
        name:
          type: string
        image_url:
          type: string
        match_count:
          type: integer
          description: Số lượng nguyên liệu trùng khớp

    RecipeDetail:
      type: object
      properties:
        id:
          type: string
        name:
          type: string
        description:
          type: string
        instructions:
          type: array
          items:
            type: string
        image_url:
          type: string
        ingredients:
          type: array
          items:
            type: object
            properties:
              name:
                type: string
              quantity:
                type: string
              unit:
                type: string

    ErrorResponse:
      type: object
      properties:
        error:
          type: string
          example: "No image provided or invalid format."
```
