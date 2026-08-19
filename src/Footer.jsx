import { CFooter, CLink } from '@coreui/react'

const FooterPage = () => (
  <CFooter className="sg-footer">
    <div>
      <CLink href="#">Slope Guard </CLink>
      <span>&copy; 2026 Buanoy National High School.</span>
    </div>
    <div>
      <span>Powered by </span>
      <CLink href="#">MandotV</CLink>
    </div>
  </CFooter>
)

export default FooterPage