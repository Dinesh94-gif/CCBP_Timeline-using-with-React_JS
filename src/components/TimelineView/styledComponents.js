import styled from 'styled-components/macro'

export const TimelineContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: space-around;
  align-items: center;
`
export const ResponsiveContainer = styled.div`
  max-width: 1110vh;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const Heading = styled.h1`
  color: #171f46;
  font-size: 18px;
  font-family: 'Roboto';
  font-weight: 500;
  text-align: center;
  line-height: 2.7;
  margin: 0px;
  @media screen and (min-width: 768px) {
    font-size: 20px;
    font-family: 'Roboto';
  }
`

export const HeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
`

export const CCBPHeading = styled.span`
  color: #2b237c;
  font-size: 24px;
  font-family: 'Roboto';
  font-weight: 500;
  margin: 0px;
  @media screen and (min-width: 768px) {
    font-size: 30px;
    font-family: 'Roboto';
  }
`
