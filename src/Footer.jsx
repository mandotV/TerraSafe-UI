import { CFooter, CLink } from '@coreui/react'

const FooterPage = () => (
  <CFooter className="sg-footer">
    <div>
      <CLink href="#">TerraSafe </CLink>
      <span>&copy; 2026 Buanoy National High School.</span>
    </div>
    <div>
      <span>Powered by </span>
      <CLink href="#">MandotV</CLink>
    </div>
  </CFooter>
)

export default FooterPage