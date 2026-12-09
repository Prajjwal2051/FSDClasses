import React, {Component, useState} from 'react';

//1 first we willmak the error boundary class 
class ErrorBoundary extends Component{
    constructor(props){
        super(props)
        this.state={
            hasError: false,
            errorMessage:""
        }
    }
 
    // now we will make a getDerievedStateFromError to set the error
    static getDerievedStateFromError(error){
        return{
            hasError:true,
            errorMessage:error.message
        }
    }

    // also we jave to logs the error
    componentDidCatch(error, errorInfo){
        console.log("Caught by ErrorBoundary", error, errorInfo)
    }

    render(){
        if(this.state.hasError){
            return(
                <div>
                    <h2>Error has been caught</h2>
                    <p>{this.state.errorMessage}</p>
                    <button onClick={()=> this.setState({
                        hasError:false,
                        errorMessage:""
                    })}></button>
                </div>
            )
        }
        return this.props.children;
        }
    }

    // now here we will do the compoent testing
    function DivisonTest(){
        const [dividedByZero, setDividedByZero] = useState(false);
        if(dividedByZero){
            const b=0;
            if(b==0){
                throw new Error("division by zero is not possible");
            }
        }
    }

    return (
        <div>
            <p>Result = {10/2}</p>
            <button onClick={ ()=>{
                setDividedByZero(true)
            }}>Triggers division by zero error</button>
        </div>
    )

    // now for the 3rd one array range testing
    function ArrayTest(){
        const [index,setIndex]=useState(1);
        const items=["meow","bhaw-bhaw","roar"]

        if(index<0 || index >=items.length){
            throw new Error("array is out of bound....")
        }


    }

    return (
        <div>
            <p>Selected items (Index {index}) : {items[index]}</p>
            <button onClick={()=>setIndex(5)}>Triggers the range wala error</button>
        </div>
    )

    // now the final boss main erapping
    export default function App(){
        return (
            <div>
                <h3>Error boundaru demo</h3>
                <ErrorBoundary>
                    <DivisonTest />
                </ErrorBoundary>

                <ErrorBoundary>
                    <ArrayTest/>
                </ErrorBoundary>
            </div>
        )
    }






