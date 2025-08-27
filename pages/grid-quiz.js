import {Col, Row} from 'antd';

const GridQuiz = () => {
    return (
    <>
    <Row gutter={16} style={{marginTop: 16, textAlign: 'center', background: '#f0ededff', padding: '30px 0'}}>
        <Col span={12} xs={24} md={6}>Column 1</Col>
        <Col span={12} xs={24} md={6}>Column 2</Col>
        <Col span={12} xs={24} md={6}>Column 3</Col>
        <Col span={12} xs={24} md={6}>Column 4</Col>
    </Row>
    </>
    );
}

export default GridQuiz;