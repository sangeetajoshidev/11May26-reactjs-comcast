import {Link } from 'react-router';
function MainLayout() {
  
    





  return (
    <div>
      <h3> Main Layout</h3>

        <nav>
            <Link to='/'>Main Layout</Link>
            <Link to='/cars'>Show Cars</Link>
        </nav>

    </div>
      
  )
}

export default MainLayout