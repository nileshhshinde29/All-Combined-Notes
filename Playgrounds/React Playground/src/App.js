import logo from './logo.svg';
import './App.css';
import Wcomp1 from './HOC/Wcomp1';
import Wcomp2 from './HOC/Wcomp2';
import CreateC from './useContext/CreateC';
import TimeOut from './TimeoutCoding/TimeOut';
import Counter from './ReduxToolkit/counter/Counter';
import { Provider } from 'react-redux';
import store from './store';
import UseMemoComponent from './Use Memo/UseMemoComponent';
import ParentComponent from './Use Callback/ParentComponent';

function App() {
  return (
    <Provider store={store}>
      <div className="container App">
        <div className="row">
          <div className="col">
            <div style={{ width: "200px", height: "100px", border: "1px solid black" }}>
              <Wcomp1 />
            </div>
          </div>
          <div className="col">
            <div style={{ width: "200px", height: "100px", border: "1px solid black" }}>
              <Wcomp2 />
            </div>
          </div>
          <div className="col">
            <div style={{ width: "200px", height: "100px", border: "1px solid black" }}>
              <CreateC />
            </div>
          </div>
          <div className="col">
            <div style={{ width: "200px", height: "100px", border: "1px solid black" }}>
              <TimeOut />
            </div>
          </div>
        </div>

        <div className="row mt-2">
          <div className="col-3">
            <div style={{ width: "200px", height: "100px", border: "1px solid black" }}>
              <Counter />
            </div>
          </div>
          <div className="col-3">
            <div style={{ width: "200px", height: "100px", border: "1px solid black" }}>
              <UseMemoComponent />
            </div>
          </div>
           <div className="col-3">
            <div style={{ width: "200px", height: "100px", border: "1px solid black" }}>
              <ParentComponent />
            </div>
          </div>

          <div className="col-4">col-4</div>
        </div>
      </div>
    </Provider>
  );
}

export default App;
