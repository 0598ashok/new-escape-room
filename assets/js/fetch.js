const https = require('https');
const fs = require('fs');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return download(response.headers.location, dest).then(resolve, reject);
      }
      const file = fs.createWriteStream(dest);
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
};

Promise.all([
  download('https://picsum.photos/seed/prison/800/600.webp', 'd:/HTML Pages/Escape-room-business/assets/images/content/prison_break.webp'),
  download('https://picsum.photos/seed/treasure/800/600.webp', 'd:/HTML Pages/Escape-room-business/assets/images/content/treasure_hunt.webp'),
  download('https://picsum.photos/seed/award/800/600.webp', 'd:/HTML Pages/Escape-room-business/assets/images/content/award_trophy.webp')
]).then(() => console.log('Downloaded successfully.'));
