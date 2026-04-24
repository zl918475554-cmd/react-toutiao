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
        overIndex: null,
        isDragging: false
    }

    skipView = path => {
        if (!this.state.isDragging) {
            this.props.history.push(path)
        }
    }

    handleTouchStart = (e, index) => {
        const touch = e.touches[0]
        this.touchStartX = touch.clientX
        this.touchStartY = touch.clientY
        this.startIndex = index
        this.hasMoved = false
    }

    handleTouchMove = (e) => {
        const touch = e.touches[0]
        const diffX = touch.clientX - this.touchStartX
        const diffY = touch.clientY - this.touchStartY

        if (Math.abs(diffX) > 5 || Math.abs(diffY) > 5) {
            this.hasMoved = true
            if (!this.state.isDragging) {
                this.setState({ isDragging: true, dragIndex: this.startIndex })
            }
        }

        if (this.state.isDragging) {
            const element = document.elementFromPoint(touch.clientX, touch.clientY)
            if (element) {
                const liElement = element.closest('li')
                if (liElement) {
                    const index = parseInt(liElement.dataset.index, 10)
                    if (!isNaN(index) && index !== this.state.overIndex) {
                        this.setState({ overIndex: index })
                    }
                }
            }
        }
    }

    handleTouchEnd = () => {
        const { dragIndex, overIndex } = this.state
        const { state: { user: { footerBarList } }, updateFooterBarOrder } = this.props
        
        if (this.hasMoved && dragIndex !== null && overIndex !== null && dragIndex !== overIndex) {
            const newList = [...footerBarList]
            const [removed] = newList.splice(dragIndex, 1)
            newList.splice(overIndex, 0, removed)
            updateFooterBarOrder(newList)
        }
        
        this.setState({ dragIndex: null, overIndex: null, isDragging: false })
    }

    render () {
        const {location: {pathname}, state: {user: {footerBarList}}} = this.props
        const { dragIndex, overIndex, isDragging } = this.state
        return (
            <footer className={`df-c border-half-top footerbar-wrapper ${isDragging ? 'dragging-mode' : ''}`}>
                <ul className="cf">
                    {
                        footerBarList.map( (item, index) => (
                            <li 
                                key={item.path} 
                                data-index={index}
                                className={`${item.path === pathname ? 'active':''} ${dragIndex === index ? 'dragging' : ''} ${overIndex === index && overIndex !== dragIndex ? 'drag-over' : ''}`}
                                onClick={this.skipView.bind(this, item.path)}
                                onTouchStart={(e) => this.handleTouchStart(e, index)}
                                onTouchMove={this.handleTouchMove}
                                onTouchEnd={this.handleTouchEnd}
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