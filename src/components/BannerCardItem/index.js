import './index.css'

const BannerCard = props => {
  const {bannerDetails} = props
  const {headerText, description, className} = bannerDetails

  return (
    <li className={`${className} banner-card-item`}>
      <div>
        <h1>{headerText}</h1>
        <p>{description}</p>
        <button type="button">Show more</button>
      </div>
    </li>
  )
}

export default BannerCard
