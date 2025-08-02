import "./LastSection.css";
import Button from "../Button/Button";

const LastSection = () => {
  return (
    <div className="last-sec-container">
      <div className="last-sec-image-wrapper">
        <img
          src="images/heropic.jpeg"
          alt="hero section"
          className="last-sec-image"
        />
      </div>
      <div className="last-sec-bottom">
        <div>
          <p>Our experts available 24/7:</p>
        </div>
        <div className="last-sec-contact">
          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjZTlmMWYxIiBkPSJNMTguOTMgMjBxLTIuNTI4IDAtNS4xODQtMS4yNjZ0LTQuOTQ0LTMuNTU1cS0yLjI3LTIuMjg4LTMuNTM2LTQuOTM1VDQgNS4wN3EwLS40NS4zLS43NlQ1LjA1IDRoMi40NzNxLjQwOCAwIC43MTIuMjU3dC40MTEuNjU5TDkuMTQyIDcuM3EuMDcuNDItLjAyNS43MzN0LS4zMzMuNTEzTDYuNTkgMTAuNTkycS42MTYgMS4xMTcgMS4zNjEgMi4wNzZ0MS41OSAxLjgxN3EuODcuODcgMS44NzQgMS42MnExLjAwNC43NDkgMi4yMDQgMS40MTRsMi4xMzktMi4xNzdxLjI0NC0uMjYzLjU0OS0uMzQ3cS4zMDQtLjA4My42NzQtLjAzM2wyLjEwMy40M3EuNDA4LjEuNjYyLjQxMXQuMjU0LjcxMnYyLjQzNXEwIC40NS0uMzEuNzV0LS43Ni4zIi8+PC9zdmc+" alt="" />
          <p>1-800-672-4399</p>
        </div>
        <div className="last-sec-chat">
          <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iLTIgLTIgMjQgMjQiPjxnIGZpbGw9IiNlOWYxZjEiPjxwYXRoIGQ9Ik03LjQ2IDIuMzMyQzguNzQuOTEzIDEwLjc0NiAwIDEzIDBjMy44NjYgMCA3IDIuNjg2IDcgNmMwIDEuOTg5LTEuMTMgMy43NTItMi44NjggNC44NDRMMTcgMTAuOTJ2NC4wNWExIDEgMCAwIDEtMS43MTguNjk2bC0xLjE0LTEuMTc0YzEuMDY5LTEuMjY0IDEuNjk4LTIuODE2IDEuNjk4LTQuNDkzYzAtNC4wNjctMy42OTgtNy4zOTUtOC4zOC03LjY2NyIvPjxwYXRoIGQ9Im04LjM4NSAxNS44ODZsLTMuNjY3IDMuNzhBMSAxIDAgMCAxIDMgMTguOTd2LTQuMDVsLS4xMzItLjA3NkMxLjEyOSAxMy43NTIgMCAxMS45ODkgMCAxMGMwLTMuMzE0IDMuMTM0LTYgNy02czcgMi42ODYgNyA2YzAgMi43MjYtMi4xMjEgNS4wMjgtNS4wMjYgNS43NThhOCA4IDAgMCAxLS41ODkuMTI4Ii8+PC9nPjwvc3ZnPg==" alt="" />
          <p>chat now</p>
        </div>
       
 <Button label='Back to top ↑'  TheButton={{
    backgroundColor: '#fff',
    color: ' #1c49c2',
    fontSize: '18px',
    padding: '12px 24px',
    border: '0px',
     borderRadius: '40px',
    cursor: 'pointer',
    fontSize: '16px',
  }} 
/>
  
      </div>
    </div>
  );
};

export default LastSection;