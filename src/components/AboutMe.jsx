import React from 'react'
import { useParams, useNavigate } from 'react-router'

export default function AboutMe() {

	/* 
	? useParams
	* router hook
	* allows you to easily extrapolate data from the url
*/

	/* 
		? useNavigate()
		* router hook
		* allows us to navigate anywhere within the BrowserRouter
	*/
	let { name } = useParams()

	let navigate = useNavigate()
	
	return (
		<div>
			{!name ? "This is the about me page" : `This page is about ${name}`}
			<button onClick={() => navigate("/")}>Go back</button>
		</div>
	)
}
