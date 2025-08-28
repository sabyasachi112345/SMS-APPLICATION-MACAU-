
// import React, { useState, useEffect } from "react";
// import {
//   Container,
//   Form,
//   Row,
//   Col,
//   Button,
//   Modal,
//   Card,
// } from "react-bootstrap";

// const SmsApplicationForm = () => {
//   // State variables
//   const [eventNumber, setEventNumber] = useState("");
//   const [smsType, setSmsType] = useState("outage");
//   const [language, setLanguage] = useState("chinese");
//   const [cause, setCause] = useState("");
//   const [smsCause, setSmsCause] = useState("");
//   const [customer, setCustomer] = useState(9);
//   const [building, setBuilding] = useState(0);
//   const [offDateTime, setOffDateTime] = useState("");
//   const [restoreDateTime, setRestoreDateTime] = useState("");
//   const [phase, setPhase] = useState("A");
//   const [repairing, setRepairing] = useState(false);
//   const [repairObservation, setRepairObservation] = useState("");
//   const [observation, setObservation] = useState("");
//   const [affectedNetwork, setAffectedNetwork] = useState("");
//   const [generator, setGenerator] = useState("");
//   const [powerLost, setPowerLost] = useState("");
//   const [dateTime, setDateTime] = useState("");
//   const [remarks, setRemarks] = useState("");
//   const [address, setAddress] = useState("");
//   const [ptList, setPtList] = useState("");
//   const [freeText, setFreeText] = useState("");
//   const [phoneNumber, setPhoneNumber] = useState("");
//   const [recipientGroup, setRecipientGroup] = useState("");

//   // Preview modal state
//   const [previewVisible, setPreviewVisible] = useState(false);
//   const [previewContent, setPreviewContent] = useState("");

//   // Save modal state
//   const [saveVisible, setSaveVisible] = useState(false);
//   const [saveContent, setSaveContent] = useState("");

//   // Enable send button only if phone number or freeText (for freetext) is filled
//   const [sendEnabled, setSendEnabled] = useState(false);

//   useEffect(() => {
//     if (smsType === "freetext") {
//       setSendEnabled(freeText.trim() !== "");
//     } else {
//       setSendEnabled(phoneNumber.trim() !== "");
//     }
//   }, [phoneNumber, freeText, smsType]);

//   // Restrict input to numbers helper for specific fields
//   const restrictInputToNumbers = (e) => {
//     const value = e.target.value.replace(/[^0-9]/g, "");
//     switch (e.target.name) {
//       case "customer":
//         setCustomer(value);
//         break;
//       case "building":
//         setBuilding(value);
//         break;
//       case "powerLost":
//         setPowerLost(value);
//         break;
//       default:
//         break;
//     }
//   };

//   // Show preview modal with formatted content
//   const showPreview = () => {
//     let content = "";
//     if (smsType === "outage") {
//       content += `Outage SMS\nEvent Number: ${eventNumber}\nCause: ${cause}\nCustomer: ${customer}\nAddress: ${address}\nOff Date Time: ${offDateTime}\nRestore Date Time: ${restoreDateTime}\nPhase: ${phase}\nRepairing Observation: ${repairObservation}`;
//     } else if (smsType === "emergency") {
//       content += `Emergency SMS\nEvent Number: ${eventNumber}\nCause: ${cause}\nObservation: ${observation}\nCustomer: ${customer}\nAddress: ${address}\nOff Date Time: ${offDateTime}\nRestore Date Time: ${restoreDateTime}`;
//     } else if (smsType === "generator") {
//       content += `Generator SMS\nEvent Number: ${eventNumber}\nCause: ${cause}\nGenerator: ${generator}\nPower Lost: ${powerLost} MW\nDate and Time: ${dateTime}\nRemarks: ${remarks}`;
//     } else if (smsType === "freetext") {
//       content += `Free Text SMS\n${freeText}`;
//     }
//     setPreviewContent(content);
//     setPreviewVisible(true);
//   };

//   // Close preview modal
//   const closePreview = () => setPreviewVisible(false);

//   // Download preview content as text file
//   const downloadPreview = () => {
//     const blob = new Blob([previewContent], { type: "text/plain" });
//     const link = document.createElement("a");
//     link.href = URL.createObjectURL(blob);
//     link.download = "preview.txt";
//     link.click();
//   };

//   // Save button handler: show save modal with form data summary
//   const saveBtn = () => {
//     let content = `Event Number: ${eventNumber}
// SMS Type: ${smsType}
// Cause: ${cause}
// SMS Cause: ${smsCause}
// Customer: ${customer}
// Building: ${building}
// Off Date Time: ${offDateTime}
// Restore Date Time: ${restoreDateTime}
// Repair Observation: ${repairObservation}
// Observation: ${observation}
// Affected Network: ${affectedNetwork}
// Generator: ${generator}
// Power Lost: ${powerLost}
// Date and Time: ${dateTime}
// Phase: ${phase}
// Remarks: ${remarks}
// Free Text: ${freeText}
// Phone Number: ${phoneNumber}
// Recipient Group: ${recipientGroup}`;
//     setSaveContent(content);
//     setSaveVisible(true);
//   };

//   // Close save modal
//   const closeSave = () => setSaveVisible(false);

//   // Send SMS handler (stub)
//   const sendSMS = () => {
//     if (!sendEnabled) return;
//     alert("Sending SMS...");
//   };

//   // Reset form handler
//   const resetForm = () => {
//     setEventNumber("");
//     setSmsType("outage");
//     setLanguage("chinese");
//     setCause("");
//     setSmsCause("");
//     setCustomer(9);
//     setBuilding(0);
//     setOffDateTime("");
//     setRestoreDateTime("");
//     setPhase("A");
//     setRepairing(false);
//     setRepairObservation("");
//     setObservation("");
//     setAffectedNetwork("");
//     setGenerator("");
//     setPowerLost("");
//     setDateTime("");
//     setRemarks("");
//     setAddress("");
//     setPtList("");
//     setFreeText("");
//     setPhoneNumber("");
//     setRecipientGroup("");
//   };

//   return (
//     <Container className="my-4">
//       <Card>
//         <Card.Header className="bg-primary text-white">
//           <h3 className="mb-0">SMS Application Form</h3>
//         </Card.Header>
//         <Card.Body>
//           <Form onSubmit={(e) => { e.preventDefault(); sendSMS(); }}>
//             <Row className="mb-3">
//               <Form.Group as={Col} md="4" controlId="eventNumber">
//                 <Form.Label>Event Number</Form.Label>
//                 <Form.Control
//                   type="text"
//                   value={eventNumber}
//                   onChange={(e) => setEventNumber(e.target.value)}
//                   required
//                   placeholder="Enter event number"
//                 />
//               </Form.Group>

//               <Form.Group as={Col} md="4" controlId="smsType">
//                 <Form.Label>SMS Type</Form.Label>
//                 <Form.Select
//                   value={smsType}
//                   onChange={(e) => setSmsType(e.target.value)}
//                   required
//                 >
//                   <option value="">-- Select --</option>
//                   <option value="outage">Outage</option>
//                   <option value="emergency">Emergency</option>
//                   <option value="generator">Generator</option>
//                   <option value="freetext">Free Text</option>
//                 </Form.Select>
//               </Form.Group>

//               <Form.Group as={Col} md="4" controlId="language">
//                 <Form.Label>Language</Form.Label>
//                 <Form.Select
//                   value={language}
//                   onChange={(e) => setLanguage(e.target.value)}
//                   required
//                 >
//                   <option value="english">English</option>
//                   <option value="chinese">中国人</option>
//                 </Form.Select>
//               </Form.Group>
//             </Row>

//             {(smsType === "outage" || smsType === "emergency" || smsType === "generator") && (
//               <>
//                 <Row className="mb-3">
//                   <Form.Group as={Col} md="6" controlId="cause">
//                     <Form.Label>Cause</Form.Label>
//                     <Form.Control
//                       type="text"
//                       value={cause}
//                       onChange={(e) => setCause(e.target.value)}
//                       placeholder="Enter cause"
//                     />
//                   </Form.Group>

//                   <Form.Group as={Col} md="6" controlId="smsCause">
//                     <Form.Label>SMS Cause</Form.Label>
//                     <Form.Control
//                       type="text"
//                       value={smsCause}
//                       onChange={(e) => setSmsCause(e.target.value)}
//                       placeholder="Enter SMS cause"
//                     />
//                   </Form.Group>
//                 </Row>

//                 <Row className="mb-3">
//                   <Form.Group as={Col} md="3" controlId="customer">
//                     <Form.Label>Customer</Form.Label>
//                     <Form.Control
//                       type="number"
//                       value={customer}
//                       readOnly
//                     />
//                   </Form.Group>

//                   <Form.Group as={Col} md="3" controlId="building">
//                     <Form.Label>Building</Form.Label>
//                     <Form.Control
//                       type="number"
//                       value={building}
//                       onChange={(e) => setBuilding(e.target.value)}
//                     />
//                   </Form.Group>

//                   <Form.Group as={Col} md="3" controlId="offDateTime">
//                     <Form.Label>Off Date Time</Form.Label>
//                     <Form.Control
//                       type="text"
//                       value={offDateTime}
//                       onChange={(e) => setOffDateTime(e.target.value)}
//                       placeholder="YYYY-MM-DD HH:mm:ss"
//                     />
//                   </Form.Group>

//                   <Form.Group as={Col} md="3" controlId="restoreDateTime">
//                     <Form.Label>Restore Date Time</Form.Label>
//                     <Form.Control
//                       type="datetime-local"
//                       value={restoreDateTime}
//                       onChange={(e) => setRestoreDateTime(e.target.value)}
//                     />
//                   </Form.Group>
//                 </Row>

//                 <Row className="mb-3">
//                   <Form.Group as={Col} md="3" controlId="phase">
//                     <Form.Label>Phase</Form.Label>
//                     <Form.Select
//                       value={phase}
//                       onChange={(e) => setPhase(e.target.value)}
//                     >
//                       <option value="">-- Select --</option>
//                       <option value="A">A</option>
//                       <option value="B">B</option>
//                       <option value="C">C</option>
//                       <option value="AB">AB</option>
//                       <option value="AC">AC</option>
//                       <option value="BC">BC</option>
//                       <option value="ABC">ABC</option>
//                     </Form.Select>
//                   </Form.Group>

//                   <Form.Group as={Col} md="3" controlId="repairing">
//                     <Form.Label>Repairing</Form.Label>
//                     <Form.Check
//                       type="checkbox"
//                       checked={repairing}
//                       onChange={(e) => setRepairing(e.target.checked)}
//                       label="Repairing"
//                     />
//                   </Form.Group>

//                   <Form.Group as={Col} md="6" controlId="repairObservation">
//                     <Form.Label>Repair Observation</Form.Label>
//                     <Form.Control
//                       type="text"
//                       value={repairObservation}
//                       onChange={(e) => setRepairObservation(e.target.value)}
//                       placeholder="Enter repair observation"
//                     />
//                   </Form.Group>
//                 </Row>

//                 <Row className="mb-3">
//                   <Form.Group as={Col} md="4" controlId="observation">
//                     <Form.Label>Observation</Form.Label>
//                     <Form.Control
//                       type="text"
//                       value={observation}
//                       onChange={(e) => setObservation(e.target.value)}
//                       placeholder="Enter observation"
//                     />
//                   </Form.Group>

//                   <Form.Group as={Col} md="4" controlId="affectedNetwork">
//                     <Form.Label>CEM Network Affected</Form.Label>
//                     <Form.Select
//                       value={affectedNetwork}
//                       onChange={(e) => setAffectedNetwork(e.target.value)}
//                     >
//                       <option value="">-- Select --</option>
//                       <option value="Yes">Yes</option>
//                       <option value="No">No</option>
//                     </Form.Select>
//                   </Form.Group>

//                   <Form.Group as={Col} md="4" controlId="generator">
//                     <Form.Label>Generator</Form.Label>
//                     <Form.Select
//                       value={generator}
//                       onChange={(e) => setGenerator(e.target.value)}
//                     >
//                       <option value="">-- Select --</option>
//                       <option value="G03">G03</option>
//                       <option value="G04">G04</option>
//                       <option value="G05">G05</option>
//                     </Form.Select>
//                   </Form.Group>
//                 </Row>

//                 <Row className="mb-3">
//                   <Form.Group as={Col} md="4" controlId="powerLost">
//                     <Form.Label>Power Lost (MW)</Form.Label>
//                     <Form.Select
//                       value={powerLost}
//                       onChange={(e) => setPowerLost(e.target.value)}
//                     >
//                       <option value="">-- Select --</option>
//                       <option value="0">0</option>
//                       <option value="10">10</option>
//                     </Form.Select>
//                   </Form.Group>

//                   <Form.Group as={Col} md="8" controlId="dateTime">
//                     <Form.Label>Date and Time</Form.Label>
//                     <Form.Control
//                       type="datetime-local"
//                       value={dateTime}
//                       onChange={(e) => setDateTime(e.target.value)}
//                     />
//                   </Form.Group>
//                 </Row>

//                 <Row className="mb-3">
//                   <Form.Group as={Col} md="6" controlId="remarks">
//                     <Form.Label>Remarks</Form.Label>
//                     <Form.Control
//                       as="textarea"
//                       rows={3}
//                       maxLength={255}
//                       value={remarks}
//                       onChange={(e) => setRemarks(e.target.value)}
//                       placeholder="Enter remarks"
//                     />
//                   </Form.Group>

//                   <Form.Group as={Col} md="6" controlId="address">
//                     <Form.Label>Address</Form.Label>
//                     <Form.Control
//                       as="textarea"
//                       rows={3}
//                       value={address}
//                       onChange={(e) => setAddress(e.target.value)}
//                       placeholder="Enter address"
//                     />
//                   </Form.Group>
//                 </Row>

//                 <Row className="mb-3">
//                   <Form.Group as={Col} md="6" controlId="ptList">
//                     <Form.Label>PT List</Form.Label>
//                     <Form.Control
//                       type="text"
//                       value={ptList}
//                       onChange={(e) => setPtList(e.target.value)}
//                       placeholder="Enter PT list"
//                     />
//                   </Form.Group>
//                 </Row>
//               </>
//             )}

//             {smsType === "freetext" && (
//               <Form.Group className="mb-3" controlId="freeText">
//                 <Form.Label>Free Text</Form.Label>
//                 <Form.Control
//                   as="textarea"
//                   rows={5}
//                   maxLength={512}
//                   value={freeText}
//                   onChange={(e) => setFreeText(e.target.value)}
//                   placeholder="Enter free text message"
//                 />
//               </Form.Group>
//             )}

//             <Row className="mb-3">
//               <Form.Group as={Col} md="6" controlId="phoneNumber">
//                 <Form.Label>Phone Number</Form.Label>
//                 <Form.Control
//                   type="tel"
//                   value={phoneNumber}
//                   onChange={(e) => setPhoneNumber(e.target.value)}
//                   disabled={recipientGroup !== "" && recipientGroup !== "----Select---"}
//                   placeholder="Enter phone number(s), comma separated"
//                 />
//               </Form.Group>

//               <Form.Group as={Col} md="6" controlId="recipientGroup">
//                 <Form.Label>Recipient Group</Form.Label>
//                 <Form.Select
//                   value={recipientGroup}
//                   onChange={(e) => setRecipientGroup(e.target.value)}
//                 >
//                   <option value="----Select---">----Select---</option>
//                   <option value="Group 1">Group 1</option>
//                   <option value="Group 2">Group 2</option>
//                   <option value="Group 3">Group 3</option>
//                 </Form.Select>
//               </Form.Group>
//             </Row>

//             <div className="d-flex justify-content-end gap-2">
//               <Button variant="secondary" onClick={resetForm}>
//                 Reset
//               </Button>
//               <Button variant="info" onClick={showPreview}>
//                 Preview
//               </Button>
//               <Button variant="warning" onClick={saveBtn}>
//                 Save
//               </Button>
//               <Button variant="primary" type="submit" disabled={!sendEnabled}>
//                 Send
//               </Button>
//             </div>
//           </Form>
//         </Card.Body>
//       </Card>

//       {/* Preview Modal */}
//       <Modal show={previewVisible} onHide={closePreview} size="lg" centered>
//         <Modal.Header closeButton>
//           <Modal.Title>SMS Preview</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <pre style={{ whiteSpace: "pre-wrap" }}>{previewContent}</pre>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="success" onClick={downloadPreview}>
//             Download
//           </Button>
//           <Button variant="secondary" onClick={closePreview}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       {/* Save Modal */}
//       <Modal show={saveVisible} onHide={closeSave} size="lg" centered>
//         <Modal.Header closeButton>
//           <Modal.Title>Save Items</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <pre style={{ whiteSpace: "pre-wrap" }}>{saveContent}</pre>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button
//             variant="success"
//             onClick={() => {
//               const blob = new Blob([saveContent], { type: "text/plain" });
//               const link = document.createElement("a");
//               link.href = URL.createObjectURL(blob);
//               link.download = "save.txt";
//               link.click();
//             }}
//           >
//             Download
//           </Button>
//           <Button variant="secondary" onClick={closeSave}>
//             Close
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </Container>
//   );
// };

// export default SmsApplicationForm;


import React, { useState, useEffect } from "react";
import {
  Container,
  Form,
  Row,
  Col,
  Button,
  Modal,
  Card,
} from "react-bootstrap";

const SmsApplicationForm = () => {
  // State variables
  const [eventNumber, setEventNumber] = useState("");
  const [smsType, setSmsType] = useState("outage");
  const [language, setLanguage] = useState("chinese");
  const [cause, setCause] = useState("");
  const [smsCause, setSmsCause] = useState("");
  const [customer, setCustomer] = useState(9);
  const [building, setBuilding] = useState(0);
  const [offDateTime, setOffDateTime] = useState("");
  const [restoreDateTime, setRestoreDateTime] = useState("");
  const [phase, setPhase] = useState("A");
  const [repairing, setRepairing] = useState(false);
  const [repairObservation, setRepairObservation] = useState("");
  const [observation, setObservation] = useState("");
  const [affectedNetwork, setAffectedNetwork] = useState("");
  const [generator, setGenerator] = useState("");
  const [powerLost, setPowerLost] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [remarks, setRemarks] = useState("");
  const [address, setAddress] = useState("");
  const [ptList, setPtList] = useState("");
  const [freeText, setFreeText] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [recipientGroup, setRecipientGroup] = useState("");

  // Preview modal state
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewContent, setPreviewContent] = useState("");

  // Save modal state
  const [saveVisible, setSaveVisible] = useState(false);
  const [saveContent, setSaveContent] = useState("");

  // Enable send button only if phone number or freeText (for freetext) is filled
  const [sendEnabled, setSendEnabled] = useState(false);

  useEffect(() => {
    if (smsType === "freetext") {
      setSendEnabled(freeText.trim() !== "");
    } else {
      setSendEnabled(phoneNumber.trim() !== "");
    }
  }, [phoneNumber, freeText, smsType]);

  // Restrict input to numbers helper for specific fields
  const restrictInputToNumbers = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    switch (e.target.name) {
      case "customer":
        setCustomer(value);
        break;
      case "building":
        setBuilding(value);
        break;
      case "powerLost":
        setPowerLost(value);
        break;
      default:
        break;
    }
  };

  // Show preview modal with formatted content
  const showPreview = () => {
    let content = `${eventNumber}\n`;

    if (smsType === "outage") {
      content += `Cause: ${smsCause}\n`;
      content += `Reason: ${cause}\n`;
      content += `Customer: ${customer}\n`;
      content += `Address: ${address}\n`;
    } else if (smsType === "emergency") {
      content += `Cause: ${smsCause}\n`;
      content += `Reason: ${cause}\n`;
      content += `Customer: ${customer}\n`;
      content += `Address: ${address}\n`;
    } else if (smsType === "generator") {
      content += `Cause: ${smsCause}\n`;
      content += `Remarks: ${remarks}\n`;
    } else if (smsType === "freetext") {
      content += freeText;
    }

    setPreviewContent(content);
    setPreviewVisible(true);
  };

  // Close preview modal
  const closePreview = () => setPreviewVisible(false);

  // Download preview content as text file
  const downloadPreview = () => {
    const blob = new Blob([previewContent], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "preview.txt";
    link.click();
  };

  // Save button handler: show save modal with form data summary
  const saveBtn = () => {
    let content = `Event Number: ${eventNumber}
SMS Type: ${smsType}
Cause: ${cause}
SMS Cause: ${smsCause}
Customer: ${customer}
Building: ${building}
Off Date Time: ${offDateTime}
Restore Date Time: ${restoreDateTime}
Repair Observation: ${repairObservation}
Observation: ${observation}
Affected Network: ${affectedNetwork}
Generator: ${generator}
Power Lost: ${powerLost}
Date and Time: ${dateTime}
Phase: ${phase}
Remarks: ${remarks}
Free Text: ${freeText}
Phone Number: ${phoneNumber}
Recipient Group: ${recipientGroup}`;
    setSaveContent(content);
    setSaveVisible(true);
  };

  // Close save modal
  const closeSave = () => setSaveVisible(false);

  // Send SMS handler (stub)
  const sendSMS = () => {
    if (!sendEnabled) return;
    alert("Sending SMS...");
  };

  // Reset form handler
  const resetForm = () => {
    setEventNumber("");
    setSmsType("outage");
    setLanguage("chinese");
    setCause("");
    setSmsCause("");
    setCustomer(9);
    setBuilding(0);
    setOffDateTime("");
    setRestoreDateTime("");
    setPhase("A");
    setRepairing(false);
    setRepairObservation("");
    setObservation("");
    setAffectedNetwork("");
    setGenerator("");
    setPowerLost("");
    setDateTime("");
    setRemarks("");
    setAddress("");
    setPtList("");
    setFreeText("");
    setPhoneNumber("");
    setRecipientGroup("");
  };

  return (
    <Container className="my-4">
      <Card>
        <Card.Header className="bg-primary text-white">
          <h3 className="mb-0">SMS Application Form</h3>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={(e) => { e.preventDefault(); sendSMS(); }}>
            <Row className="mb-3">
              <Form.Group as={Col} md="4" controlId="eventNumberInput">
                <Form.Label>Event Number</Form.Label>
                <Form.Control
                  type="text"
                  value={eventNumber}
                  onChange={(e) => setEventNumber(e.target.value)}
                  required
                  placeholder="Enter event number"
                />
              </Form.Group>

              <Form.Group as={Col} md="4" controlId="smsTypeSelect">
                <Form.Label>SMS Type</Form.Label>
                <Form.Select
                  value={smsType}
                  onChange={(e) => setSmsType(e.target.value)}
                  required
                >
                  <option value="">-- Select --</option>
                  <option value="outage">Outage</option>
                  <option value="emergency">Emergency</option>
                  <option value="generator">Generator</option>
                  <option value="freetext">Free Text</option>
                </Form.Select>
              </Form.Group>

              <Form.Group as={Col} md="4" controlId="languageSelect">
                <Form.Label>Language</Form.Label>
                <Form.Select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  required
                >
                  <option value="english">English</option>
                  <option value="chinese">中国人</option>
                </Form.Select>
              </Form.Group>
            </Row>

            {(smsType === "outage" || smsType === "emergency" || smsType === "generator") && (
              <>
                <Row className="mb-3">
                  <Form.Group as={Col} md="6" controlId="SmsCauseSelect">
                    <Form.Label>SMS Cause</Form.Label>
                    <Form.Control
                      type="text"
                      value={smsCause}
                      onChange={(e) => setSmsCause(e.target.value)}
                      placeholder="Enter SMS cause"
                    />
                  </Form.Group>

                  <Form.Group as={Col} md="6" controlId="causeSelect">
                    <Form.Label>Cause</Form.Label>
                    <Form.Control
                      type="text"
                      value={cause}
                      onChange={(e) => setCause(e.target.value)}
                      placeholder="Enter cause"
                    />
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} md="3" controlId="customerInput">
                    <Form.Label>Customer</Form.Label>
                    <Form.Control
                      type="number"
                      value={customer}
                      readOnly
                    />
                  </Form.Group>

                  <Form.Group as={Col} md="3" controlId="buildingInput">
                    <Form.Label>Building</Form.Label>
                    <Form.Control
                      type="number"
                      value={building}
                      onChange={(e) => setBuilding(e.target.value)}
                      name="building"
                      onInput={restrictInputToNumbers}
                    />
                  </Form.Group>

                  <Form.Group as={Col} md="3" controlId="offDateTimeInput">
                    <Form.Label>Off Date Time</Form.Label>
                    <Form.Control
                      type="text"
                      value={offDateTime}
                      onChange={(e) => setOffDateTime(e.target.value)}
                      placeholder="YYYY-MM-DD HH:mm:ss"
                    />
                  </Form.Group>

                  <Form.Group as={Col} md="3" controlId="restoreDateTimeInput">
                    <Form.Label>Restore Date Time</Form.Label>
                    <Form.Control
                      type="datetime-local"
                      value={restoreDateTime}
                      onChange={(e) => setRestoreDateTime(e.target.value)}
                    />
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} md="3" controlId="phaseSelect">
                    <Form.Label>Phase</Form.Label>
                    <Form.Select
                      value={phase}
                      onChange={(e) => setPhase(e.target.value)}
                    >
                      <option value="">-- Select --</option>
                      <option value="A">A</option>
                      <option value="B">B</option>
                      <option value="C">C</option>
                      <option value="AB">AB</option>
                      <option value="AC">AC</option>
                      <option value="BC">BC</option>
                      <option value="ABC">ABC</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group as={Col} md="3" controlId="repairObservationInput">
                    <Form.Label>Repairing Observation</Form.Label>
                    <Form.Control
                      type="text"
                      value={repairObservation}
                      onChange={(e) => setRepairObservation(e.target.value)}
                      placeholder="Enter repair observation"
                    />
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} md="4" controlId="observationInput">
                    <Form.Label>Observation</Form.Label>
                    <Form.Control
                      type="text"
                      value={observation}
                      onChange={(e) => setObservation(e.target.value)}
                      placeholder="Enter observation"
                    />
                  </Form.Group>

                  <Form.Group as={Col} md="4" controlId="affectedNetworkInput">
                    <Form.Label>CEM Network Affected</Form.Label>
                    <Form.Select
                      value={affectedNetwork}
                      onChange={(e) => setAffectedNetwork(e.target.value)}
                    >
                      <option value="">-- Select --</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group as={Col} md="4" controlId="generatorInput">
                    <Form.Label>Generator</Form.Label>
                    <Form.Select
                      value={generator}
                      onChange={(e) => setGenerator(e.target.value)}
                    >
                      <option value="">-- Select --</option>
                      <option value="G03">G03</option>
                      <option value="G04">G04</option>
                      <option value="G05">G05</option>
                    </Form.Select>
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} md="4" controlId="powerLostInput">
                    <Form.Label>Power Lost (MW)</Form.Label>
                    <Form.Select
                      value={powerLost}
                      onChange={(e) => setPowerLost(e.target.value)}
                      name="powerLost"
                      onInput={restrictInputToNumbers}
                    >
                      <option value="">-- Select --</option>
                      <option value="0">0</option>
                      <option value="10">10</option>
                    </Form.Select>
                  </Form.Group>

                  <Form.Group as={Col} md="8" controlId="dateTimeInput">
                    <Form.Label>Date and Time</Form.Label>
                    <Form.Control
                      type="datetime-local"
                      value={dateTime}
                      onChange={(e) => setDateTime(e.target.value)}
                    />
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} md="6" controlId="RemarkInput">
                    <Form.Label>Remarks</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      maxLength={255}
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      placeholder="Enter remarks"
                    />
                  </Form.Group>

                  <Form.Group as={Col} md="6" controlId="addressInput">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Enter address"
                    />
                  </Form.Group>
                </Row>

                <Row className="mb-3">
                  <Form.Group as={Col} md="6" controlId="ptList">
                    <Form.Label>PT List</Form.Label>
                    <Form.Control
                      type="text"
                      value={ptList}
                      onChange={(e) => setPtList(e.target.value)}
                      placeholder="Enter PT list"
                    />
                  </Form.Group>
                </Row>
              </>
            )}

            {smsType === "freetext" && (
              <Form.Group className="mb-3" controlId="freeText">
                <Form.Label>Free Text</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  maxLength={512}
                  value={freeText}
                  onChange={(e) => setFreeText(e.target.value)}
                  placeholder="Enter free text message"
                />
              </Form.Group>
            )}

            <Row className="mb-3">
              <Form.Group as={Col} md="6" controlId="phoneNumber">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  disabled={recipientGroup !== "" && recipientGroup !== "----Select---"}
                  placeholder="Enter phone number(s), comma separated"
                />
              </Form.Group>

              <Form.Group as={Col} md="6" controlId="recipientGroup">
                <Form.Label>Recipient Group</Form.Label>
                <Form.Select
                  value={recipientGroup}
                  onChange={(e) => setRecipientGroup(e.target.value)}
                >
                  <option value="----Select---">----Select---</option>
                  <option value="Group 1">Group 1</option>
                  <option value="Group 2">Group 2</option>
                  <option value="Group 3">Group 3</option>
                </Form.Select>
              </Form.Group>
            </Row>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={resetForm}>
                Reset
              </Button>
              <Button variant="info" onClick={showPreview}>
                Preview
              </Button>
              <Button variant="warning" onClick={saveBtn}>
                Save
              </Button>
              <Button variant="primary" type="submit" disabled={!sendEnabled}>
                Send
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      {/* Preview Modal */}
      <Modal show={previewVisible} onHide={closePreview} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>SMS Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <pre style={{ whiteSpace: "pre-wrap" }}>{previewContent}</pre>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={downloadPreview}>
            Download
          </Button>
          <Button variant="secondary" onClick={closePreview}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Save Modal */}
      <Modal show={saveVisible} onHide={closeSave} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>Save Items</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <pre style={{ whiteSpace: "pre-wrap" }}>{saveContent}</pre>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="success"
            onClick={() => {
              const blob = new Blob([saveContent], { type: "text/plain" });
              const link = document.createElement("a");
              link.href = URL.createObjectURL(blob);
              link.download = "save.txt";
              link.click();
            }}
          >
            Download
          </Button>
          <Button variant="secondary" onClick={closeSave}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default SmsApplicationForm;
