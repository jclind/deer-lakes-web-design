import React from 'react'
import styles from './PricingContent.module.scss'
import PricingCardContainer from '../../../Common/PricingCardContainer/PricingCardContainer'
const PricingContent = () => {
  return (
    <div className={styles.pricing_content}>
      <div className='page__inner'>
        <div className={styles.heading}>
          <h2 className='section-title'>Pricing</h2>
          <h3 className='section-subtitle'>
            Pick the plan that fits
          </h3>
        </div>
        <PricingCardContainer />
      </div>
    </div>
  )
}

export default PricingContent
