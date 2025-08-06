import styled from 'styled-components'

export const AppContaiener = styled.div`
  background-color: #25262c;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`
export const ResponsiveContainer = styled.div`
  width: 90%;
  margin: auto;
  background-color: #1b1c22;
  padding: 15px;
  display: flex;
`
export const TextEditorAndImgContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`
export const Heading = styled.h1`
  color: #f8fafc;
  font-family: 'roboto';
  font-size: 30px;
  font-weight: 500;
`
export const Img = styled.img`
  width: 90%;
`

export const TextAreaContainer = styled.div`
  background-color: #25262c;
  border-radius: 15px;
  border: 1px solid #334155;
  width: 100%;
`
export const ButtonsList = styled.ul`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-left: 0px;
  padding: 15px;
  margin: 0px;
  border-bottom: 1px solid #334155;
`
export const ButtonItem = styled.li`
  list-style: none;
  margin-right: 10px;
`
export const Button = styled.button`
  background-color: transparent;
  border: none;
  outline: none;
  cursor: pointer;
  color: ${props => (props.color ? '#faff00' : '#f1f5f9')};
`
export const TextArea = styled.textarea`
  width: 100%;
  height: 60vh;
  background-color: #25262c;
  border: none;
  outline: none;
  padding: 20px;
  color: #cbd5e1;
  font-style: ${props => (props.fontFamily ? 'italic' : 'normal')};
  font-weight: ${props => (props.boldText ? 'bold' : 'normal')};
  text-decoration: ${props => (props.fontDecorate ? 'underline' : 'normal')};
`
