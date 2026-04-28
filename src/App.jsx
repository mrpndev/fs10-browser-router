import { useState } from 'react'
import './App.css'
import Nav from './components/Nav'
import AboutMe from './components/AboutMe'
import Photos from './components/Photos'
import Contact from './components/Contact'
import { BrowserRouter, Route, Routes } from 'react-router'


function App() {

	return (
		<>
			<BrowserRouter>
				<Nav />
				<Routes>
					<Route path='/' element={<h1>This is home route</h1>}/>
					<Route path='/aboutme' element={<AboutMe/>}>
						<Route path='/aboutme/:name' element={<AboutMe/>} />
					</Route>
					<Route path='/photos' element={<Photos/>} />
					<Route path='/contact' element={<Contact/>} />
					<Route path='*' element={<h1>404 Page Not Found</h1>} />
				</Routes>
			</BrowserRouter>
		</>
	)
}
export default App

/* 
	? React Router
	* dependency which can create endpoints for us
	* they can correspond to the endpoints on the server
	* as we hit the specific endpoint, we render the component

	? How to use
	* install using `npm i react-router`
	* import BrowserRouter component
		* this component encapsulates entire application
		* often mounted inside main.jsx, wrapping App/ component
	* encapsulate your components into Routes
		* Routes is a main container holding elements
		* declares where components will live
	* Route
		* individual path you can take
		* takes path prop (url)
		* takes element prop (component to render)
*/

/* 
	? Challenge
	* add a contact me route
	* build a component with one or two input fields
*/