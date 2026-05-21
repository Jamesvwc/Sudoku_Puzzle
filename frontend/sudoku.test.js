import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';

const mockDocument = {
  getElementById: vi.fn(),
  querySelectorAll: vi.fn(),
};

global.document = mockDocument;
global.window = { location: { href: '' } };

global.fetch = vi.fn();

describe('Sudoku Game Functions', () => {
  beforeEach(() => {
    
    vi.resetAllMocks();
  });

  describe('selectHint function', () => {
    it('should reveal the correct cell value when a tile is selected', async () => {
      // mocking the selected tile
      const mockSelectedTile = {
        id: '0-2',
        innerText: '',
        style: {}
      };

      // mocking the solution data
      const mockSolutionData = {
        solution: [
          ['5','3','4','6','7','8','9','1','2'],
          ['6','7','2','1','9','5','3','4','8'],
          ['1','9','8','3','4','2','5','6','7']
        ]
      };

      // mocking global functions and document methods
      global.selectedTile = vi.fn().mockReturnValue(mockSelectedTile);
      global.resetDigits = vi.fn();
      
      // mocking fetch to return solution data
      global.fetch = vi.fn().mockResolvedValue({
        json: vi.fn().mockResolvedValue(mockSolutionData)
      });

      async function selectHint() {
        resetDigits();
        const response = await fetch('/solution');
        const data = await response.json();
        const { solution } = data;
        
        if (selectedTile() == null) {
          alert("Please select a square");
          return;
        }
        
        let id = selectedTile().id;
        let q = id.charAt(0);
        let r = id.charAt(2);
        selectedTile().innerText = solution[q][r];
      }

      // calling the function here
      await selectHint();

      
      expect(resetDigits).toHaveBeenCalled();
      expect(mockSelectedTile.innerText).toBe('4');
    });
  });

  describe('selectCheckCell function', () => {
    it('should check the selected cell and change background color', async () => {
      // mocking the selected tile
      const mockSelectedTile = {
        id: '0-2',
        innerText: '4',
        style: {},
        classList: { contains: vi.fn().mockReturnValue(false) }
      };

      // mocking the solution data
      const mockSolutionData = {
        solution: [
          ['5','3','4','6','7','8','9','1','2'],
          ['6','7','2','1','9','5','3','4','8'],
          ['1','9','8','3','4','2','5','6','7']
        ]
      };

      
      global.selectedTile = vi.fn().mockReturnValue(mockSelectedTile);
      global.resetDigits = vi.fn();
      global.removeHighlight = vi.fn();
      
    
      global.fetch = vi.fn().mockResolvedValue({
        json: vi.fn().mockResolvedValue(mockSolutionData)
      });

      // starting the selectCheckCell function
      async function selectCheckCell() {
        resetDigits();
        const response = await fetch('/solution');
        const data = await response.json();
        const { solution } = data;
        
        if (selectedTile() == null) {
          alert("Please select a square");
          return;
        }
        
        let id = selectedTile().id;
        let b = selectedTile();
        id.toString();
        let q = id.charAt(0);
        let r = id.charAt(2);
        
        if (b.innerText == solution[q][r]) {
          removeHighlight();
          b.style.backgroundColor = "lightgreen";
          setTimeout(function() {
            b.style.backgroundColor = "white";
          }, 2000);
        } else {
          removeHighlight();
          b.style.backgroundColor = "lightcoral";
          setTimeout(function() {
            b.style.backgroundColor = "white";
          }, 2000);
        }
      }

      // calling the function
      await selectCheckCell();

      
      expect(resetDigits).toHaveBeenCalled();
      expect(removeHighlight).toHaveBeenCalled();
      expect(mockSelectedTile.style.backgroundColor).toBe("lightgreen");
    });
  });

  describe('Time function calculation', () => {
    it('should format time correctly for various input seconds', () => {
      // the time function
      function Time(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const largerMinutes = minutes < 10 ? "0" + minutes : minutes;
        const largerSeconds = remainingSeconds < 10 ? "0" + remainingSeconds : remainingSeconds;
        return `${largerMinutes}:${largerSeconds}`;
      }

      // test cases
      expect(Time(0)).toBe('00:00');
      expect(Time(30)).toBe('00:30');
      expect(Time(61)).toBe('01:01');
      expect(Time(3600)).toBe('60:00');
    });
  });
});