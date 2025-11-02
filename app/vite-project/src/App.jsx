import './App.css';
import ContactHeader from './Components/ContactHeader/ContactHeader';
import Navigation from './Components/Navigation/Navigation';
import AddCourse from './Components/ContactForm/AddCourse';

function App() {

  return (
    <div>
      <Navigation/>
      <ContactHeader/>
      <AddCourse/>
    </div>
  )
}

export default App;