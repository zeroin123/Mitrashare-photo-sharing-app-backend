import { v4 as uuid } from 'uuid';
import { addNewPhoto } from '../db/index.js';
import { extname, join } from 'path';

export const uploadPhotoRoute = {
  method: 'post',
  path: '/upload',
  handler: async (req, res) => {
    try {
      const user = req.user;
      const { title } = req.body;
      const { file } = req.files; // ✅ correct

      if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const extension = extname(file.name);
      const newFileName = uuid() + extension;
      const uploadPath = join('src', 'uploads', newFileName);

      await file.mv(uploadPath);

      
      const photo = await addNewPhoto(
        '/' + newFileName,
        title,
        user.uid
      );

      
      res.status(200).json(photo);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Upload failed' });
    }
  },
};
