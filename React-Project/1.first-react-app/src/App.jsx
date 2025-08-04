import Header from './components/Header.jsx'; 
import Footer from './components/Footer.jsx';
import Card from './components/Carder.jsx';

function App() {
  return (
    <>
      <Header />
      <Card name="Raunik Rai" description="A Web Developer Intern at Ampcus Tech "/>
      <Card name="Harshit" description="A Java Developer at Ampcus Tech" isEmployee={true}/>

      <Footer/>
      
      {/* <Footer/> */}
    </>
  );
}

export default App;
