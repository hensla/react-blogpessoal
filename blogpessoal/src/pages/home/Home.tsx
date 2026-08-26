import React from "react";

function Home(){
    return (
        <>
        <div style = {{
            backgroundColor:"#312e81",
            display:"flex",
            justifyContent:"center"
        }}
        >
            <div
                style={{
                    display:"grid",
                    gridTemplateColumns:"1fr 1fr",
                    color:"white",
                    width:"100%",
                    maxWidth:"1280"
                }}
                >
                    <div
                        style={{
                            display:"flex",
                            flexDirection:"column",
                            gap:"1rem",
                            alignItems:"center",
                            justifyContent:"center",
                            paddingTop:"1rem",
                            paddingBottom:"1rem"
                        }}
                        >
                            <h2 style={{
                                fontSize:"3rem",
                                fontWeight:"bold"
                            }}
                            >
                                Sejam bem vindos!!!
                            </h2>
                            <p style={{
                                fontSize:"1.25rem"
                            }}
                            >
                                Expresse aqui seus pensamentos e opiniões 
                            </p>
                            <div style={{
                                display:"flex",
                                justifyContent:"space-around",
                                gap:"1rem"
                            }}
                            >

                            </div>
                    </div>
            </div>
        </div>
        </>
    )   
}

export default Home