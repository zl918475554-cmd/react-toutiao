import React from 'react'
import {Link, withRouter} from 'react-router-dom'
import Icon from 'components/Icon-svg'
import './index.less'
import connect from 'connect'
import { updateFooterBarOrder } from 'actions/user'
@connect
@withRouter
export default class extends React.Component {
    state = {
        dragIndex: null,
        overIndex: null
    }

    skipView = path => {
        this.props.history.push(path)
    }

    handleDragStart = (index) => {
        this.setState({ dragIndex: index })
    }

    handleDragOver = (e) => {
        e.preventDefault()
    }

    handleDragEnter = (index) => {
        this.setState({ overIndex: index })
    }

    handleDragLeave = () => {
        this.setState({ overIndex: null })
    }

    handleDrop = (index) => {
        const { dragIndex } = this.state
        const { dispatch, state: { user: { footerBarList } } } = this.props
        
        if (dragIndex !== null && dragIndex !== index) {
            const newList = [...footerBarList]
            const [removed] = newList.splice(dragIndex, 1)
            newList.splice(index, 0, removed)
            dispatch(updateFooterBarOrder(newList))
        }
        
        this.setState({ dragIndex: null, overIndex: null })
    }

    handleDragEnd = () => {
        this.setState({ dragIndex: null, overIndex: null })
    }

    render () {
        const {location: {pathname}, state: {user: {footerBarList}}} = this.props
        const { dragIndex, overIndex } = this.state
        return (
            <footer className="df-c border-half-top footerbar-wrapper">
                <ul className="cf">
                    {
                        footerBarList.map( (item, index) => (
                            <li 
                                key={index} 
                                className={`${item.path === pathname ? 'active':''} ${dragIndex === index ? 'dragging' : ''} ${overIndex === index ? 'drag-over' : ''}`}
                                onClick={this.skipView.bind(this, item.path)}
                                draggable
                                onDragStart={() => this.handleDragStart(index)}
                                onDragOver={this.handleDragOver}
                                onDragEnter={() => this.handleDragEnter(index)}
                                onDragLeave={this.handleDragLeave}
                                onDrop={() => this.handleDrop(index)}
                                onDragEnd={this.handleDragEnd}
                            >
                                <Icon iconName={item.icon}></Icon>
                                <div>{item.title}</div>
                            </li>
                        ))
                    }
                </ul>
            </footer>
        )
    }
}