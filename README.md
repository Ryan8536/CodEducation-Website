# CodEducation-Website
Making the website for CodEducation FSU


-Made with Vercel


- HomePage
-Learn page(describing what we are and what we do)
-Integrate pictures into the homepage
-Join page(Redirecting link to the FSU HQ page)
-Calander/Events Page
-E board page(Learn Page)
-Misson Statment Page(Learn Page)
-Add Sponsor Ebe to one of the pages
-Contact us/Get Involved page with Linktree- Insta,Flare,Discord,etc
-Blog Page

## Changing the homepage photos

The homepage album shows every picture in `public/album/home`. There is no code to edit.
The About page can use the same component with `public/album/about`:
`<Album album="about" heading="..." />`.

**On GitHub (nothing to install)**
1. Open the `public/album/home` folder and delete the pictures you don't want.
2. Click **Add file > Upload files** and drag in your pictures, or a whole folder of them.
3. Click **Commit changes**. The photos change the next time the site deploys.

**On your computer:** replace the files in `public/album/home`, then commit and push.

**Good to know**
- Use JPG, PNG, WebP or AVIF. iPhone HEIC photos are skipped, so export them as JPG first.
- The file name becomes the caption and the alt text, so describe the picture: `2-study-night.jpg` shows "Study night". The number sets the order.
- Camera names like `IMG_1234.jpg` show no caption.
- Photos are cropped to 4:3 from the center. Six to nine landscape photos look best.
- If the folder is empty, pixel ducks fill in.

## Announcing an event

Fill in `featuredEvent` in `src/lib/site.ts` (there is an example above it). The homepage then shows
the date, place, a countdown and an "Add to calendar" link, and goes back to "Events all semester"
when the event ends.
