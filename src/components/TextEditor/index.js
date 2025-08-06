import {Component} from 'react'
import {VscBold} from 'react-icons/vsc'
import {GoItalic} from 'react-icons/go'
import {AiOutlineUnderline} from 'react-icons/ai'
import {
  AppContaiener,
  ResponsiveContainer,
  TextEditorAndImgContainer,
  Heading,
  Img,
  TextAreaContainer,
  ButtonsList,
  ButtonItem,
  Button,
  TextArea,
} from './styledComponent'

class TextEditor extends Component {
  state = {isBold: false, isItalic: false, isTextDecorate: false}

  onChangeToBold = () => {
    this.setState(prevState => ({
      isBold: !prevState.isBold,
    }))
  }

  onChangeToItalic = () => {
    this.setState(prevState => ({
      isItalic: !prevState.isItalic,
    }))
  }

  onChangeToTextDecoration = () => {
    this.setState(prevState => ({
      isTextDecorate: !prevState.isTextDecorate,
    }))
  }

  render() {
    const {isBold, isItalic, isTextDecorate} = this.state
    return (
      <AppContaiener>
        <ResponsiveContainer>
          <TextEditorAndImgContainer>
            <Heading>Text Editor</Heading>
            <Img
              src="https://assets.ccbp.in/frontend/react-js/text-editor-img.png"
              alt="text editor"
            />
          </TextEditorAndImgContainer>
          <TextAreaContainer>
            <ButtonsList>
              <ButtonItem>
                <Button
                  type="button"
                  onClick={this.onChangeToBold}
                  color={isBold}
                  data-testid="bold"
                >
                  <VscBold size={20} />
                </Button>
              </ButtonItem>
              <ButtonItem>
                <Button
                  type="button"
                  onClick={this.onChangeToItalic}
                  color={isItalic}
                  data-testid="italic"
                >
                  <GoItalic size={20} />
                </Button>
              </ButtonItem>
              <ButtonItem>
                <Button
                  type="button"
                  onClick={this.onChangeToTextDecoration}
                  color={isTextDecorate}
                  data-testid="underline"
                >
                  <AiOutlineUnderline size={20} />
                </Button>
              </ButtonItem>
            </ButtonsList>
            <TextArea
              boldText={isBold}
              fontFamily={isItalic}
              fontDecorate={isTextDecorate}
            />
          </TextAreaContainer>
        </ResponsiveContainer>
      </AppContaiener>
    )
  }
}

export default TextEditor
