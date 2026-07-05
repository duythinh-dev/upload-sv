# uploads

Thu muc nay luu cac file media duoc upload boi `uploadSV`.

## Cau truc

```text
uploads/
  avatars/   Anh dai dien nguoi dung
  posts/     Anh bai viet
  stories/   Anh story
```

Mot so file anh co the dang nam truc tiep trong `uploads/` do du lieu cu hoac qua trinh test. Source hien tai uu tien luu file theo tung folder hop le: `avatars`, `posts`, `stories`.

## Cach server su dung

- Express serve static folder nay tai route `/uploads`.
- URL public co dang:

```text
http://localhost:<PORT>/uploads/<folder>/<filename>
```

Vi du:

```text
http://localhost:3000/uploads/posts/example.jpg
```

## Quy uoc upload

- API upload nhan file qua field `image`.
- Body can co `folder` va gia tri phai la mot trong cac folder hop le:
  - `avatars`
  - `posts`
  - `stories`
- File duoc validate truoc khi luu.
- Ten file moi duoc tao bang UUID, vi du: `1115ed5b-8a69-4767-9895-4a8c794b1891.jpg`.
- Gioi han upload hien tai: `5MB`.

## Luu y phat trien

- Thu muc nay la storage runtime, khong nen sua ten file hoac xoa file thu cong neu database/service khac dang tham chieu toi URL do.
- Khi can xoa anh, nen dung API delete:

```text
DELETE /api/images/:folder/:filename
```

- Khi can lay thong tin URL anh, dung API:

```text
GET /api/images/:folder/:filename
```

- Neu repository khong can luu file upload that, nen chi commit `README.md` va/hoac `.gitkeep`, con cac file media sinh ra trong qua trinh chay app nen duoc ignore bang `.gitignore`.
