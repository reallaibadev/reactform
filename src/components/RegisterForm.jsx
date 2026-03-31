export default function RegisterForm() {
  return (
    <>
      <h1>Register</h1>
      <form>
        <div>
          First Name: <input type="text" placeholder="John" />
          Last Name: <input type="text" placeholder="Smith" />
        </div>

        <div>
          Male <input type="radio" name="gender" />
          Female <input type="radio" name="gender" />
          Other <input type="radio" name="gender" />
        </div>

        <div>
          Email: <input type="email" placeholder="your email" />
          Password: <input type="password" placeholder="your password" />
        </div>

        <div>
          Birthday:
          <select>
            <option>Month</option>
          </select>
          <select>
            <option>Day</option>
          </select>
          <select>
            <option>Year</option>
          </select>
        </div>

        <div>
          I agree to the terms and conditions <input type="checkbox" />
        </div>

        <button type="submit">Submit</button>
      </form>
    </>
  );
}