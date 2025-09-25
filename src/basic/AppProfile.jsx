import './App.css';
import Avatar from './components/Avatar';
import Profile from './components/Profile';

function AppProfile() {
  const handleClick = (event)=> {
    console.log(event);
    alert('hello');
  };
  return (
    <>
    <button onClick={handleClick}>Button</button>
    <Avatar image="https://images.unsplash.com/photo-1744370614231-4605ec37890a?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" isNew={true}/>
      <Profile
        image="https://images.unsplash.com/photo-1744370614231-4605ec37890a?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        name="Joy kim"
        title="Data Engineer"
        isNew={true}
      />
      <Profile
        image="https://images.unsplash.com/photo-1747734786792-317d1d8e8690?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        name="John Doe"
        title="Data Engineer"
      />
      <Profile
        image="https://images.unsplash.com/photo-1746540368676-3ea770f8b9e3?q=80&w=1886&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        name="Dong kim"
       title="Data Engineer"
      />
    </>
  );
}

export default AppProfile;
