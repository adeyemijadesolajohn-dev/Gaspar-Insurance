import React, { useEffect, useState } from "react";
import "../styles/BallBackground.scss";

const BallBackground = () => {
  const [balls, setBalls] = useState([
    { id: 1, x: 0, y: 0, dx: 0, dy: 0, size: 350, mass: 1, isColliding: false },
    { id: 2, x: 0, y: 0, dx: 0, dy: 0, size: 700, mass: 3, isColliding: false },
  ]);

  useEffect(() => {
    let animationFrameId;
    const initialSpeed = 2;

    const initializeBalls = () => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const screenScale = Math.min(screenWidth, screenHeight) / 1200;
      const scaledSpeed = initialSpeed * screenScale;

      const newBalls = [
        {
          id: 1,
          x: screenWidth - 350, // Starts from upper right
          y: 0,
          dx: -scaledSpeed, // Moves towards lower left
          dy: scaledSpeed,
          size: 350,
          mass: 1,
          isColliding: false,
        },
        {
          id: 2,
          x: 0, // Starts from lower left
          y: screenHeight - 700,
          dx: scaledSpeed, // Moves towards upper right
          dy: -scaledSpeed,
          size: 700,
          mass: 3,
          isColliding: false,
        },
      ];
      return newBalls;
    };

    const animate = () => {
      setBalls((prevBalls) => {
        const screenWidth = window.innerWidth;
        const screenHeight = window.innerHeight;
        const [ball1, ball2] = prevBalls.map((b) => ({
          ...b,
          isColliding: false,
        }));

        // Check for ball-to-ball collision
        const nextX1 = ball1.x + ball1.dx;
        const nextY1 = ball1.y + ball1.dy;
        const nextX2 = ball2.x + ball2.dx;
        const nextY2 = ball2.y + ball2.dy;

        let dx = nextX2 - nextX1;
        let dy = nextY2 - nextY1;
        let distance = Math.sqrt(dx * dx + dy * dy);
        const combinedRadii = ball1.size / 2 + ball2.size / 2;

        if (distance < combinedRadii) {
          ball1.isColliding = true;
          ball2.isColliding = true;

          const overlap = combinedRadii - distance;
          const correctionX = (dx / distance) * (overlap / 2);
          const correctionY = (dy / distance) * (overlap / 2);
          ball1.x -= correctionX;
          ball1.y -= correctionY;
          ball2.x += correctionX;
          ball2.y += correctionY;

          dx = ball2.x - ball1.x;
          dy = ball2.y - ball1.y;
          distance = Math.sqrt(dx * dx + dy * dy);

          const normalX = dx / distance;
          const normalY = dy / distance;
          const tangentX = -normalY;
          const tangentY = normalX;

          const v1Normal = ball1.dx * normalX + ball1.dy * normalY;
          const v1Tangent = ball1.dx * tangentX + ball1.dy * tangentY;
          const v2Normal = ball2.dx * normalX + ball2.dy * normalY;
          const v2Tangent = ball2.dx * tangentX + ball2.dy * tangentY;

          const newV1Normal =
            (v1Normal * (ball1.mass - ball2.mass) + 2 * ball2.mass * v2Normal) /
            (ball1.mass + ball2.mass);
          const newV2Normal =
            (v2Normal * (ball2.mass - ball1.mass) + 2 * ball1.mass * v1Normal) /
            (ball1.mass + ball2.mass);

          ball1.dx = newV1Normal * normalX + v1Tangent * tangentX;
          ball1.dy = newV1Normal * normalY + v1Tangent * tangentY;
          ball2.dx = newV2Normal * normalX + v2Tangent * tangentX;
          ball2.dy = newV2Normal * normalY + v2Tangent * tangentY;
        }

        const updatedBalls = [ball1, ball2].map((ball) => {
          let newDx = ball.dx;
          let newDy = ball.dy;
          let newX = ball.x + newDx;
          let newY = ball.y + newDy;

          // Wall collision logic
          if (newX + ball.size / 2 >= screenWidth) {
            newX = screenWidth - ball.size / 2;
            newDx = -Math.abs(newDx);
          } else if (newX <= -ball.size / 2) {
            newX = -ball.size / 2;
            newDx = Math.abs(newDx);
          }

          if (newY + ball.size / 2 >= screenHeight) {
            newY = screenHeight - ball.size / 2;
            newDy = -Math.abs(newDy);
          } else if (newY <= -ball.size / 2) {
            newY = -ball.size / 2;
            newDy = Math.abs(newDy);
          }

          return { ...ball, x: newX, y: newY, dx: newDx, dy: newDy };
        });

        return updatedBalls;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      cancelAnimationFrame(animationFrameId);
      setBalls(initializeBalls());
      animationFrameId = requestAnimationFrame(animate);
    };

    setBalls(initializeBalls());
    animationFrameId = requestAnimationFrame(animate);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="background-container">
      {balls.map((ball) => (
        <div
          key={ball.id}
          className={`ball ball-${ball.id === 1 ? "one" : "two"} ${
            ball.isColliding ? "colliding" : ""
          }`}
          style={{ transform: `translate(${ball.x}px, ${ball.y}px)` }}
        ></div>
      ))}
    </div>
  );
};

export default BallBackground;
