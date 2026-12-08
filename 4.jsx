import React, {Component} from 'react';

class CityLifeCycle extends Component{
    // 1. mounting intitalises state 
    constructor(props){
        super(props);
        this.state={
            city:"mysore"
        };
        console.log("1.Mounting: constructor")
    }

    // 2 Mounting & updating 
    static getDerivedStateFromProps(props,state){
        console.log("2. Mounting/Updating: getDerievedStateFromProps")
        return null;

    }
    //3  updating 
    shouldComponentUpdate(nextProps, nextState){
        console.log("3. updating: shouldComponentUpdate");
        return true;

    }

    //4 is the mounting and updating
    render (){
        console.log("4. Mounting and updating : return the jsx display");
        return(
            <div>

                <h2>Current city: {this.state.city}</h2>
            </div>

        );
    }
    // 5. Mounting: runs onces  after the first render
    componentDidMount(){
        console.log("5. Mounting: component did mount")
        setTimeout(()=>{
            this.setState({
                city:"Banglore"
                
            })
        },2000);
    }
    // 6. now we will update and captures the dom infor before updating are commited
    getSnapshotBeforeUpdate(prevProps, prevState){
        console.log("6 Updating: getSnapShotBeforeUpdate")
        return `Previous city was ${prevState.city}`
    }

    // 7. runs the dom updates witht he snapshpt value
    componentDidUpdate(prevProps,prevState,snapshot){
        console.log("7. updating: component did update | snapshot", snapshot)
    }

}
export default CityLifeCycle;