export default function Buttons({ href, target, rel }) {
  const className = `
    relative z-[1]
    my-4 mx-auto block
    w-[6em] h-[2.6em]
    text-center
    overflow-hidden
    cursor-pointer
    rounded-[6px]
    border-2 border-[#0077ff]
    text-[17px] text-[#0077ff]
    leading-[2.5em]

    before:absolute
    before:left-full
    before:top-full
    before:-z-[1]
    before:h-[200px]
    before:w-[150px]
    before:rounded-full
    before:bg-[#0077ff]
    before:content-['']
    before:transition-all
    before:duration-300

    hover:text-white
    hover:before:left-[-30px]
    hover:before:top-[-30px]
  `;

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className={className}>
        Sign Up
      </a>
    );
  }

  return <button className={className}>Sign Up</button>;
}