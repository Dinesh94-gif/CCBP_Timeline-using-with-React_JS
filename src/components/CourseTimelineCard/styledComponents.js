import styled from 'styled-components/macro'

export const CourseTitleAndDurationContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  @media screen and (min-height: 768px) {
    flex-direction: row;
    align-items: center;
  }
`
export const CourseTitle = styled.h1`
  color: #171f46;
  font-size: 16px;
  font-family: 'Roboto';
  font-weight: 700;
  line-height: 1.3;
  margin: 0px;
  @media screen and (min-width: 768px) {
    font-size: 24px;
    font-family: 'Roboto';
  }
`

export const DurationContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`

export const Duration = styled.p`
  color: #171f46;
  font-size: 12px;
  font-family: 'Roboto';
  font-weight: 600;
  line-height: 1.2;
  margin-left: 4px;
  @media screen and (min-width: 768px) {
    font-size: 14px;
    font-family: 'Roboto';
  }
`

export const CourseDescription = styled.p`
  color: #1e293b;
  font-size: 12px;
  font-family: 'Roboto';
  line-height: 1.5;
  margin-top: 0px;
  @media screen and (min-width: 768px) {
    font-size: 16px;
    font-family: 'Roboto';
  }
`

export const CourseTagsList = styled.ul`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  padding: 0px;
  margin: 0px;
`

export const CourseTagItem = styled.li`
  list-style-type: none;
`

export const CourseTag = styled.p`
  background-color: #1e293b;
  color: #2b237c;
  font-size: 10px;
  font-family: 'Roboto';
  font-weight: 500;
  line-height: 1.6;
  border-radius: 4px;
  margin-bottom: 8px;
  margin-right: 8px;
  padding: 4px 8px;
  margin: 0px;
  @media screen and (min-width: 768px) {
    font-size: 12px;
    font-family: 'Roboto';
    font-weight: 600;
  }
`
