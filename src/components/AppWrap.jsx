export default function AppWrap() {
  return (
    <div>
      <Navbar>
        <Avatar
          image='https://placeimg.com/400/400/any'
          name='John Doe'
          size={400}
        />
        <p>안녕하세요, 저는 존 도우입니다.</p>
      </Navbar>

      <Navbar>
        <h1>Welcome to My Website</h1>
        <p>This is a simple React application.</p>
      </Navbar>
    </div>
  );
}

function Navbar({ children }) {
  return <header style={{ backgroundColor: 'yellow' }}>{children}</header>;
}

function Avatar({ image, name, size }) {
  return (
    <img
      src={image}
      alt={name}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        border: '2px solid black',
      }}
    />
  );
}
