export default function VideoAds() {
  return (
    <>
      <div className="luxury-card rounded-2xl overflow-hidden h-64 relative col-span-2">
        <iframe className="w-full h-full"
          src="https://www.youtube.com/embed/0zIq0wOD51Q?autoplay=1&mute=1&loop=1&playlist=0zIq0wOD51Q"
          title="Basmati Rice Ad" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen></iframe>
      </div>
      <div className="luxury-card rounded-2xl overflow-hidden h-48 border-2 border-yellow-600">
        <iframe className="w-full h-full"
          src="https://www.youtube.com/embed/cD7m1QEQKk4?autoplay=1&mute=1"
          title="YouTube video player" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen></iframe>
      </div>
    </>
  );
}