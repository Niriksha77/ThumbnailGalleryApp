import './index.css'

const ThumbnailItem = props => {
  const {details, isActive, changeImage} = props
  const {id, thumbnailUrl, thumbnailAltText} = details

  const onClickThumbnail = () => {
    changeImage(id)
  }

  const activeClass = isActive ? 'active' : ''

  return (
    <li className="thumbnail-item">
      <button
        type="button"
        className="thumbnail-button"
        onClick={onClickThumbnail}
      >
        <img
          src={thumbnailUrl}
          alt={thumbnailAltText}
          className={`thumbnail-image ${activeClass}`}
        />
      </button>
    </li>
  )
}

export default ThumbnailItem
