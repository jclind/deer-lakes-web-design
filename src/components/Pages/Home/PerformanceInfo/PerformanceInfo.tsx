import React from 'react'
import styles from './PerformanceInfo.module.scss'
import { features } from './features'
const PerformanceInfo = () => {
  return (
    <div className={styles.performance_info}>
      <div className={`page__inner ${styles.page__inner}`}>
        <div className={styles.content}>
          <h2 className={`section-title text-inverted ${styles.box_1}`}>
            Why speed, accessibility, and SEO matter
          </h2>
          <div className={`${styles.images_container} ${styles.box_2}`}>
            <div className={styles.chart_image}>
              <img
                src='/images/DLWD_performance_stats_chart_medium.webp'
                width={700}
                height={700}
                alt='Performance Info'
                loading='lazy'
              />
            </div>
            <div className={styles.times_image}>
              <img
                src='/images/DLWD_performance_stats_times_medium.webp'
                width={1000}
                height={562}
                alt='Performance Info'
                loading='lazy'
              />
            </div>
          </div>
          <div className={`${styles.features} ${styles.box_3}`}>
            {features.map((feature, index) => (
              <div className={styles.feature} key={index}>
                <div className={styles.icon__container}>
                  <feature.icon className={styles.icon} />
                </div>
                <div className={styles.right}>
                  <h3 className='text-inverted'>{feature.title}</h3>
                  <p className='text-inverted section-paragraph'>
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PerformanceInfo
